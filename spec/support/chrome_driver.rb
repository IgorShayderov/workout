# frozen_string_literal: true

Capybara.register_driver :selenium_chrome_headless do |app|
  options = Selenium::WebDriver::Chrome::Options.new
  options.add_argument('--headless=new')
  options.add_argument('--window-size=1280,900')

  Capybara::Selenium::Driver.new(app, browser: :chrome, options: options)
end

# Chrome 158 rejects the wildcard storage reset in Capybara 3.40.0.
# Ending the WebDriver session discards the temporary browser profile.
if Capybara::VERSION == '3.40.0'
  RSpec.configure do |config|
    config.prepend_after(:each, type: :feature, js: true) do
      next unless Capybara.current_driver == :selenium_chrome_headless

      driver = Capybara.current_session.driver
      driver.quit
      driver.options.delete(:http_client)
    end
  end
end
