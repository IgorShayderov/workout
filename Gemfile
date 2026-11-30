# frozen_string_literal: true

source 'https://rubygems.org'

ruby file: '.ruby-version'

gem 'rails', '~> 8.1.4', '>= 8.1.4.1'
gem 'pg'
gem 'puma'
gem 'redis'
gem 'propshaft'
gem 'vite_rails'
gem 'jbuilder'
gem 'devise'
gem 'gon'
gem 'bootsnap', require: false

group :development, :test do
  gem 'debug', platforms: %i[mri windows], require: 'debug/prelude'
  gem 'factory_bot_rails'
  gem 'rspec-rails'
end

group :development do
  gem 'listen'
  gem 'web-console'
  gem 'letter_opener'
  gem 'rubocop-rails', require: false
end

group :test do
  gem 'capybara'
  gem 'selenium-webdriver'
  gem 'database_cleaner-active_record'
  gem 'rails-controller-testing'
  gem 'shoulda-matchers'
end

# Windows and JRuby do not use the system zoneinfo files.
gem 'tzinfo-data', platforms: %i[windows jruby]
