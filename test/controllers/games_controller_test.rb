require "test_helper"

class GamesControllerTest < ActionDispatch::IntegrationTest
  include Devise::Test::IntegrationHelpers

  test "enregistre la progression du joueur" do
    user = User.create!(email: "koko@example.test", password: SecureRandom.hex)
    sign_in user

    patch games_update_url, params: { level: 3 }, as: :json

    assert_response :success
    assert_equal 3, user.current_game.reload.level
  end
end
