# Workout.

Workout helps you comfortably plan your sport training program. Just create new training program, pick necessary exercises and assign this training program on certain day. You can write number of sets and reps if you wish so. After you perform training program several times you can see statistics and watch your progress.

Quasar + Ruby on Rails

## Development

Install Ruby from `.ruby-version`, Node.js 24 LTS (24.15 or newer), and PostgreSQL. With
PostgreSQL running, use `bin/setup` to install dependencies and prepare the
database. Set `DATABASE_URL` if you use a database connection outside the
settings in `config/database.yml`.

Run `bin/rails server` and `bin/vite dev` in separate terminals. Run Ruby
specs with `bundle exec rspec` against a dedicated test database and frontend
tests with `npm test`. The browser specs require Chrome.

When upgrading an existing installation, run `bin/rails db:migrate` to
update the Active Storage tables before serving requests. Set `DATABASE_URL`
in production and build assets with `RAILS_ENV=production bin/rails assets:precompile`.

## Mobile packaging

The Quasar screens run in Rails through the Vite integration. [Quasar Vite plugin](https://quasar.dev/start/vite-plugin/)
To package these screens for iOS or Android, a Capacitor build needs a standalone
`index.html` and its own way to sign in and fetch data from Rails over HTTPS.
The current web entry gets the signed-in user, initial workout data, and CSRF
token from the Rails page. [Capacitor setup guide](https://capacitorjs.com/docs/getting-started)
