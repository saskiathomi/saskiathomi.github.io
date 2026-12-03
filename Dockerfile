FROM ruby:4.0

WORKDIR /usr/src/app

# Install the exact versions pinned in Gemfile.lock
COPY Gemfile Gemfile.lock ./
RUN bundle install

# Command to serve the Jekyll site
CMD ["bundle", "exec", "jekyll", "serve", "-H", "0.0.0.0", "--force_polling", "--config", "_config.yml,_config_docker.yml"]
