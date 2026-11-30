# frozen_string_literal: true

class AddServiceNameToActiveStorageBlobs < ActiveRecord::Migration[6.0]
  def up
    add_column :active_storage_blobs, :service_name, :string
    change_column_null :active_storage_blobs, :service_name, false,
                       Rails.configuration.active_storage.service.to_s
  end

  def down
    remove_column :active_storage_blobs, :service_name
  end
end
