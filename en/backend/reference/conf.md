---
url: /fastapi_best_architecture_docs/en/backend/reference/conf.md
description: >-
  fba configuration lives in backend/core/conf.py. All application and plugin
  settings should be placed in this file
---
::: tip
When configuring plugins or deployment parameters, have AI check `backend/core/conf.py`, `.env`, plugin `[settings]`, and configuration priority together with  to reduce environment-related issues.
:::

fba configuration lives in `backend/core/conf.py`.
All application and plugin settings should be placed in this file. Settings tagged with  default to environment variable configuration.

## Configuration Standards

fba splits configuration into **static** and **dynamic**. Static configuration is resolved when `Settings` is initialized; dynamic configuration is loaded on demand from the parameter-config plugin during business runtime.

### Configuration Priority

Effective priority from highest to lowest:

```mermaid
graph LR
    Dynamic("Dynamic config") --> System("System env vars")
    System --> DotEnv[".env"]
    DotEnv --> Plugin["Plugin settings"]
    Plugin --> Defaults["conf.py defaults"]
```

Static configuration priority is defined by `Settings.settings_customise_sources()`:

```text
System env vars -> .env -> Plugin settings -> conf.py defaults
```

Earlier sources take higher priority. Plugin `[settings]` in `plugin.toml` only provide hot-pluggable defaults and cannot override system environment variables or `.env`.

Dynamic configuration is not a Pydantic Settings source. It is a **runtime override layer** applied after static configuration is resolved. When business code calls the dynamic config loader, values from the parameter-config plugin override same-named values already resolved into the `settings` singleton. Fields that are not configured or not mapped are left unchanged by that load.

### Usage Boundaries

* System environment variables: for container, CI/CD, and production injection — secrets, connection info, and environment-specific settings
* `.env`: for local or single-machine deployment; do not commit real secrets
* Plugin `[settings]`: non-sensitive, public, hot-pluggable default values for plugins
* `conf.py`: field declarations, type constraints, and built-in defaults — the global configuration contract
* Dynamic configuration: business settings that need to be adjusted at runtime via the admin UI; only fields explicitly declared in the loader with type converters may be overridden

## Environment Configuration

### `ENVIRONMENT` &#x20;

Environment mode. When set to `prod`, OpenAPI-related online docs are disabled.

## FastAPI Configuration

### `FASTAPI_API_V1_PATH`&#x20;

API version path configuration

### `FASTAPI_TITLE`&#x20;

OpenAPI online docs title

### `FASTAPI_DESCRIPTION`&#x20;

OpenAPI online docs description

### `FASTAPI_DOCS_URL`&#x20;

Swagger docs URL

### `FASTAPI_REDOC_URL`&#x20;

ReDoc docs URL

### `FASTAPI_OPENAPI_URL`&#x20;

OpenAPI JSON data URL

### `FASTAPI_STATIC_FILES`&#x20;

Whether to enable FastAPI static file serving

## Database Configuration

::: warning
Starting from fba 2.0.0, the `DATABASE_TYPE` and `DATABASE_CHARSET` settings have been removed along with MySQL support
:::

### `DATABASE_HOST` &#x20;

Database host address

### `DATABASE_PORT` &#x20;

Database port number

### `DATABASE_USER` &#x20;

Database username

### `DATABASE_PASSWORD` &#x20;

Database password

### `DATABASE_SOURCES`&#x20;

Extra data source configuration. Keys are data source names, values are database URLs. `default` is the default data source

::: tip
Once extra data sources are configured, use them through `async_db_session(source='xxx')`
:::

### `DATABASE_ECHO`&#x20;

Whether to output SQLAlchemy operation logs

### `DATABASE_POOL_ECHO`&#x20;

Whether to output SQLAlchemy pool operation logs

### `DATABASE_SCHEMA`&#x20;

Database name to connect to

### `DATABASE_PK_MODE`&#x20;

Database primary-key mode. More details: [Switch primary key](./pk.md)

::: caution
Do not change this setting casually!!! It can cause fatal issues!!!
:::

## Redis Configuration

### `REDIS_HOST` &#x20;

Redis server host address

### `REDIS_PORT` &#x20;

Redis server port number

### `REDIS_PASSWORD` &#x20;

Redis password

### `REDIS_DATABASE` &#x20;

Default Redis logical database index used globally (0–15)

### `REDIS_TIMEOUT`&#x20;

Socket read/write timeout and Redis TCP connection timeout

### `REDIS_MAX_CONNECTIONS`&#x20;

Connection pool maximum size; extra requests queue instead of creating new connections

### `REDIS_POOL_TIMEOUT`&#x20;

Timeout when waiting for an idle connection (seconds)

## HTTP Cache Configuration

### `HTTP_CACHE_TTL`&#x20;

HTTP cache TTL (seconds). See [Cache](./cache.md) for details

## Snowflake

### `SNOWFLAKE_ENABLED`&#x20;

Whether to enable the Snowflake algorithm as the distributed primary-key generation strategy

### `SNOWFLAKE_DATACENTER_ID` &#x20;

Snowflake datacenter ID

### `SNOWFLAKE_WORKER_ID` &#x20;

Snowflake worker ID

::: warning
`SNOWFLAKE_DATACENTER_ID` and `SNOWFLAKE_WORKER_ID` must both be non-None or both be None.

When both are non-None, Snowflake uses these values (suitable for single-machine, single-process scenarios).

When both are None, Snowflake allocates them automatically (suitable for multi-thread, multi-process, and distributed scenarios).
:::

### `SNOWFLAKE_REDIS_PREFIX`&#x20;

Redis prefix for Snowflake configuration storage

### `SNOWFLAKE_HEARTBEAT_INTERVAL_SECONDS`&#x20;

Heartbeat interval (seconds) after Snowflake configuration is stored in Redis

::: warning
This value should not be greater than `SNOWFLAKE_NODE_TTL_SECONDS`
:::

### `SNOWFLAKE_NODE_TTL_SECONDS`&#x20;

TTL (seconds) for Snowflake configuration stored in Redis

## Token Configuration

### `TOKEN_SECRET_KEY` &#x20;

Secret key for token generation and parsing, used to prevent token tampering. Generate with: `secrets.token_urlsafe(32)`

::: danger
Keep this value secure to avoid malicious attacks.
:::

### `TOKEN_ALGORITHM`&#x20;

Token encryption algorithm

### `TOKEN_EXPIRE_SECONDS`&#x20;

Token expiration time (seconds)

### `TOKEN_REFRESH_EXPIRE_SECONDS`&#x20;

Refresh token expiration time (seconds)

### `TOKEN_REDIS_PREFIX`&#x20;

Redis prefix for token storage

### `TOKEN_EXTRA_INFO_REDIS_PREFIX`&#x20;

Redis prefix for token extra info storage

### `TOKEN_ONLINE_REDIS_PREFIX`&#x20;

Redis prefix for token online status storage

### `TOKEN_REFRESH_REDIS_PREFIX`&#x20;

Redis prefix for refresh token storage

### `TOKEN_SESSION_REDIS_PREFIX`&#x20;

Redis prefix for token session storage

### `TOKEN_REQUEST_UNDERLYING_SECURITY`&#x20;

Whether to enable request-level underlying security checks

### `TOKEN_REQUEST_PATH_EXCLUDE`&#x20;

JWT / RBAC route whitelist. Requests matching these paths will not have token authenticity checked.

::: warning
fba uses JWT middleware to parse tokens, obtain user info, and assign it to the FastAPI request object. If a route is included in this configuration, `request.user` will be unavailable.
:::

### `TOKEN_REQUEST_PATH_EXCLUDE_PATTERN`&#x20;

JWT / RBAC route whitelist as regex patterns matched from the start of the route. Matching request paths will not have token authenticity checked. Same caveats as above.

## User Security Configuration

### `USER_LOCK_REDIS_PREFIX`&#x20;

Redis prefix for user lock storage

### `USER_LOCK_THRESHOLD`&#x20;

Password-error lock threshold. `0` disables locking.

### `USER_LOCK_SECONDS`&#x20;

User lock duration (seconds)

### `USER_PASSWORD_EXPIRY_DAYS`&#x20;

Password validity period in days. `0` means never expires.

### `USER_PASSWORD_REMINDER_DAYS`&#x20;

Password expiry reminder in days. `0` means no reminder.

### `USER_PASSWORD_HISTORY_CHECK_COUNT`&#x20;

Number of historical passwords checked to prevent reuse

### `USER_PASSWORD_MIN_LENGTH`&#x20;

Minimum password length

### `USER_PASSWORD_MAX_LENGTH`&#x20;

Maximum password length

### `USER_PASSWORD_REQUIRE_SPECIAL_CHAR`&#x20;

Whether passwords require special characters

## Login Configuration

### `LOGIN_CAPTCHA_ENABLED`&#x20;

Whether to enable login captcha

### `LOGIN_CAPTCHA_REDIS_PREFIX`&#x20;

Redis prefix for login captcha storage

### `LOGIN_CAPTCHA_EXPIRE_SECONDS`&#x20;

Login captcha expiration time (seconds)

### `LOGIN_FAILURE_PREFIX`&#x20;

Redis prefix for login failure storage

## JWT Configuration

### `JWT_USER_REDIS_PREFIX`&#x20;

Redis prefix used by JWT middleware to store user info

## RBAC Configuration

[More details](./RBAC.md){.read-more}

### `RBAC_ROLE_MENU_MODE`&#x20;

Whether to enable RBAC role-menu mode

### `RBAC_ROLE_MENU_EXCLUDE`&#x20;

When role-menu mode is enabled, permission identifiers that skip RBAC authorization (when the API permission identifier matches the user's menu permission identifier)

## Cookie Configuration

### `COOKIE_REFRESH_TOKEN_KEY`&#x20;

Cookie key name when storing the refresh token

### `COOKIE_REFRESH_TOKEN_EXPIRE_SECONDS`&#x20;

Cookie expiration time for the refresh token (seconds)

## Data Permission Configuration

### `DATA_PERMISSION_MODEL_EXCLUDE`&#x20;

SQLAlchemy models excluded from data filtering

### `DATA_PERMISSION_COLUMN_EXCLUDE`&#x20;

SQLAlchemy model columns excluded from data filtering, e.g. id, password

### `DATA_PERMISSION_MODEL_TEMPLATE_VARIABLES`&#x20;

Template variables available for data-rule models

### `DATA_PERMISSION_COLUMN_TEMPLATE_VARIABLES`&#x20;

Template variables available for data-rule columns

### `DATA_PERMISSION_TEMPLATE_VARIABLES`&#x20;

Template variables available for data-rule values

## Socket.IO Configuration

### `WS_NO_AUTH_MARKER`&#x20;

Marker that skips user authentication when connecting to the Socket.IO service

::: danger
Keep this value secure to avoid malicious attacks.
:::

## CORS Configuration

### `CORS_ALLOWED_ORIGINS`&#x20;

Allowed origins for cross-origin requests, without a trailing `/`, e.g. `http//127.0.0.1:8000`

### `CORS_EXPOSE_HEADERS`&#x20;

Exposed headers for cross-origin responses; these headers may be added to request headers

## Middleware Configuration

### `MIDDLEWARE_CORS`&#x20;

Whether to enable the CORS middleware

## Time Configuration

### `DATETIME_TIMEZONE`&#x20;

Global timezone

### `DATETIME_FORMAT`&#x20;

Format used when converting datetime to string

## File Upload Configuration

::: warning
Some settings may be overridden by nginx.
:::

### `UPLOAD_READ_SIZE`&#x20;

Buffer size when reading file content during upload

### `UPLOAD_IMAGE_EXT_INCLUDE`&#x20;

Allowed image file types for upload

### `UPLOAD_IMAGE_SIZE_MAX`&#x20;

Maximum allowed image file size

### `UPLOAD_VIDEO_EXT_INCLUDE`&#x20;

Allowed video file types for upload

### `UPLOAD_VIDEO_SIZE_MAX`&#x20;

Maximum allowed video file size

## Demo Mode Configuration

### `DEMO_MODE`&#x20;

Whether to enable demo mode. When enabled, only `GET` and `OPTIONS` requests are allowed.

### `DEMO_MODE_EXCLUDE`&#x20;

APIs that are not rate-restricted when demo mode is enabled

## IP Location Configuration

### `IP_LOCATION_PARSE`&#x20;

Mode for resolving the requester's location information

### `IP_LOCATION_REDIS_PREFIX`&#x20;

Redis prefix for location information storage

### `IP_LOCATION_EXPIRE_SECONDS`&#x20;

Location information cache duration (seconds)

## Trace ID

### `TRACE_ID_REQUEST_HEADER_KEY`&#x20;

Trace ID request header key name

### `TRACE_ID_LOG_LENGTH`&#x20;

Trace ID log length; must be less than or equal to 32

### `TRACE_ID_LOG_DEFAULT_VALUE`&#x20;

Default Trace ID value in logs

## Logging

### `LOG_FORMAT`&#x20;

Log content format (shared by console and file)

## Logging (Console)

### `LOG_STD_LEVEL`&#x20;

Log level

## Logging (File)

### `LOG_FILE_ACCESS_LEVEL`&#x20;

Access log level

### `LOG_FILE_ERROR_LEVEL`&#x20;

Error log level

### `LOG_ACCESS_FILENAME`&#x20;

Access log filename

### `LOG_ERROR_FILENAME`&#x20;

Error log filename

## Operation Logs

### `OPERA_LOG_PATH_EXCLUDE`&#x20;

Operation log path exclusions. Request paths in this list will not record operation logs.

### `OPERA_LOG_REDACT_KEYS`&#x20;

Keys to redact from API request parameters in operation logs

### `OPERA_LOG_QUEUE_MAXSIZE`&#x20;

Operation log queue maximum capacity

### `OPERA_LOG_QUEUE_BATCH_CONSUME_SIZE`&#x20;

Operation log queue batch consume size. When the limit is reached, operation logs are written to the database in batches.

### `OPERA_LOG_QUEUE_TIMEOUT`&#x20;

Operation log queue timeout. When the limit is reached, operation logs are written to the database in batches.

### `OPERA_LOG_QUEUE_DRAIN_TIMEOUT`&#x20;

Maximum time to wait for the operation log queue to drain on shutdown (seconds)

### `OPERA_LOG_BODY_MAX_SIZE`&#x20;

Maximum number of bytes of request body content recorded in operation logs

## Plugin Configuration

### `PLUGIN_REQUIRED`&#x20;

Plugins that must be loaded when the project starts

### `PLUGIN_PIP_CHINA`&#x20;

Whether to use a China mirror when downloading plugin dependencies via pip

### `PLUGIN_PIP_INDEX_URL`&#x20;

Index URL when downloading plugin dependencies via pip

### `PLUGIN_PIP_MAX_RETRY`&#x20;

Maximum pip download retry count

### `PLUGIN_REDIS_PREFIX`&#x20;

Redis prefix for plugin information storage

## I18n Configuration

### `I18N_DEFAULT_LANGUAGE`&#x20;

Default language for internationalized responses

## Grafana Configuration

### `GRAFANA_METRICS_ENABLE`&#x20;

Whether to enable the Grafana suite

::: warning
If you do not need observability integration, we recommend leaving this disabled.
:::

### `GRAFANA_OTLP_GRPC_ENDPOINT`&#x20;

Grafana OTLP gRPC endpoint for sending telemetry data

### `GRAFANA_PROMETHEUS_APP_NAME`&#x20;

Application name identifying the backend service in Prometheus

### `GRAFANA_CELERY_OTEL_SERVICE_NAME`&#x20;

Service name used when Celery workers report OpenTelemetry data

### `GRAFANA_METRICS_PATH`&#x20;

Path Prometheus uses to scrape FastAPI metrics

### `GRAFANA_PROMETHEUS_EXEMPLAR_TRACE_ID_KEY`&#x20;

Label key name for correlating Trace IDs in Prometheus exemplars

## App: Task

### `CELERY_BROKER_REDIS_DATABASE` &#x20;

Redis logical database used by the Celery broker

### `CELERY_RABBITMQ_HOST` &#x20;

Host address for Celery connecting to RabbitMQ

### `CELERY_RABBITMQ_PORT` &#x20;

Port for Celery connecting to RabbitMQ

### `CELERY_RABBITMQ_USERNAME` &#x20;

Username for Celery connecting to RabbitMQ

### `CELERY_RABBITMQ_PASSWORD` &#x20;

Password for Celery connecting to RabbitMQ

### `CELERY_BROKER`&#x20;

Celery broker mode (defaults to Redis in development; forced to RabbitMQ in production)

### `CELERY_RABBITMQ_VHOST`&#x20;

vhost for Celery connecting to RabbitMQ

### `CELERY_REDIS_PREFIX`&#x20;

Redis prefix for Celery data storage

### `CELERY_TASK_MAX_RETRIES`&#x20;

Maximum retry count when a Celery task fails

## Plugin: OAuth2

### `OAUTH2_GITHUB_CLIENT_ID` &#x20;

GitHub client ID

### `OAUTH2_GITHUB_CLIENT_SECRET` &#x20;

GitHub client secret

### `OAUTH2_GOOGLE_CLIENT_ID` &#x20;

Google client ID

### `OAUTH2_GOOGLE_CLIENT_SECRET` &#x20;

Google client secret

### `OAUTH2_STATE_REDIS_PREFIX`&#x20;

Redis prefix for OAuth2 state information storage

### `OAUTH2_STATE_EXPIRE_SECONDS`&#x20;

OAuth2 state information expiration time in Redis (seconds)

### `OAUTH2_GITHUB_REDIRECT_URI`&#x20;

GitHub redirect URI; must match the GitHub OAuth Apps configuration

### `OAUTH2_GOOGLE_REDIRECT_URI`&#x20;

Google redirect URI; must match the Google OAuth 2.0 client configuration

### `OAUTH2_FRONTEND_LOGIN_REDIRECT_URI`&#x20;

Frontend redirect URI after successful login

### `OAUTH2_FRONTEND_BINDING_REDIRECT_URI`&#x20;

Frontend redirect URI after successful binding

## Plugin: Email

### `EMAIL_USERNAME` &#x20;

Email sender username

### `EMAIL_PASSWORD` &#x20;

Email sender password

### `EMAIL_HOST`&#x20;

Email service host address

### `EMAIL_PORT`&#x20;

Email service host port

### `EMAIL_SSL`&#x20;

Whether to enable SSL when sending email

### `EMAIL_CAPTCHA_REDIS_PREFIX`&#x20;

Redis prefix for email captcha storage

### `EMAIL_CAPTCHA_EXPIRE_SECONDS`&#x20;

Email captcha cache duration (seconds)
