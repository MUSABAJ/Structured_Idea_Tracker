src/
├── config/                                   # App configuration: server setup, DB, auth strategies, logging
│   ├── Events.js                             # App-wide EventEmitter; triggers emails on events like verifyEmail
│   ├── environments.js                       # Loads and Joi-validates all required environment variables
│   ├── exceptionHandler.js                   # Global process handlers for uncaught exceptions/rejections
│   ├── express.js                            # Builds the Express app: middleware, logging, routes, error handling
│   ├── mongoose.js                           # Connects to MongoDB and auto-registers all models in src/models
│   ├── nodemailer.js                         # Configures a Gmail OAuth2 nodemailer transporter
│   ├── passport/
│   │   ├── facebookStrategy.js               # Passport strategy for Facebook OAuth login
│   │   ├── googleStrategy.js                 # Passport strategy for Google OAuth login
│   │   ├── index.js                          # Registers all passport strategies (local, jwt, google, facebook)
│   │   ├── jwtStrategy.js                    # Authenticates requests via JWT bearer token
│   │   └── localStrategy.js                  # Passport strategy for email/password login
│   ├── routes.js                             # Mounts feature routers (test, user) onto one Express router
│   └── winston.js                            # Winston logger config; writes error/combined log files
├── controllers/
│   ├── middlewares.js                        # authenticateJwt middleware guarding protected routes
│   └── user.js                               # Route handlers for signup/login/account/OAuth callbacks
├── errors/
│   ├── APIError.js                           # HTTP-aware error class (message, status, public flag)
│   └── APPError.js                           # Base application Error class capturing stack trace
├── index.js                                  # Server entry point: connects DB, verifies mailer, starts Express
├── models/
│   └── users/
│       ├── index.js                          # Builds the Mongoose User model from schema + methods/statics
│       ├── methods.js                        # Instance methods, e.g. createUser
│       ├── schema.js                         # Mongoose schema for users, with save hooks that trigger emails
│       └── statics.js                        # Static methods, e.g. authenticateUser
├── routes/
│   ├── test.js                               # Health-check route ("API up and running")
│   └── user.js                               # User routes: create, login, account, OAuth flows
├── scripts/                                  # Standalone CLI tooling for migrations and DB dumps
│   ├── commands/
│   │   ├── helpers.js                        # Migration/rollback command implementations
│   │   └── index.js                          # Re-exports the migration/rollback handlers
│   ├── index.js                              # CLI entry (commander) exposing the migration scripts
│   └── utils/
│       ├── dumpDb.js                         # Shells out to mongodump to back up collections
│       └── index.js                          # Helpers for scripts: base64 strings, directory checks, etc.
├── utils/
│   ├── constants.js                          # Shared constants: model names, password strength regex
│   ├── index.js                              # Auth helpers: password hashing, JWT signing, activation URLs
│   ├── mailTemplate.js                       # Inline HTML template for the activation email
│   └── templates/
│       ├── createMail.js                     # Renders email-example.html via handlebars with given data
│       └── email-example.html                # Generic HTML email template (title/description/link)
└── validators/
    ├── errors.parser.js                      # Turns express-validator errors into a 400 response
    └── user.validator.js                     # Validation rules for user creation/login/activation