# frozen_string_literal: true

module ActiveStorageHelpers
  def create_file_blob(
    filename: 'alphabet.jpg',
    content_type: 'image/jpg'
  )
    file_fixture(filename).open do |io|
      ActiveStorage::Blob.create_and_upload!(
        io: io,
        filename: filename,
        content_type: content_type
      )
    end
  end
end

RSpec.configure do |config|
  config.include ActiveStorageHelpers
end
