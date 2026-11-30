# frozen_string_literal: true

require 'rails_helper'

RSpec.feature 'Authentication', js: true do
  scenario 'signs out from the Quasar navigation' do
    sign_in(create(:user))
    sign_out

    expect(page).to have_current_path(new_user_session_path)
    expect(page).to have_button('Log in')
  end
end
