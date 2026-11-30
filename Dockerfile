FROM node:24.19-trixie-slim AS node

FROM ruby:4.0.10-slim-trixie

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential libatomic1 libpq-dev postgresql-client tzdata \
    && rm -rf /var/lib/apt/lists/*

COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/npm
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -s ../lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx

ENV RAILS_ENV=production BUNDLE_FROZEN=1 BUNDLE_WITHOUT=development:test RAILS_SERVE_STATIC_FILES=1

COPY .ruby-version Gemfile Gemfile.lock ./
RUN bundle install

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN DATABASE_URL=postgresql:///workout_production SECRET_KEY_BASE_DUMMY=1 \
    VITE_RUBY_SKIP_ASSETS_PRECOMPILE_INSTALL=true bin/rails assets:precompile

EXPOSE 3000
CMD ["bin/rails", "server", "-b", "0.0.0.0"]
