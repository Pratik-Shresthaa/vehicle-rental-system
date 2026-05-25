# Hyrox Rental

Beginner level Vehicle Rental System made with PHP, MySQL, HTML, CSS and JavaScript.

## Folder Structure

```text
vehicle-rental-system/
|- actions/
|  |- auth.php
|  |- booking.php
|  `- vehicle.php
|- api/
|  |- bookings/index.php
|  |- maintenance/index.php
|  `- vehicles/booked_dates.php
|- assets/
|  |- css/style.css
|  |- images/logo.png
|  `- js/app.js
|- backend/
|  |- models/
|  |  |- BookingModel.php
|  |  |- MaintenanceModel.php
|  |  `- StripePaymentModel.php
|  `- routes/
|     |- api_common.php
|     `- api_routes.php
|- database/
|  |- schema.sql
|  |- sprint2_booking_payments_update.sql
|  `- seed.sql
|- includes/
|  |- config.php
|  |- db.php
|  |- email.php
|  |- footer.php
|  |- functions.php
|  |- header.php
|  `- jwt.php
|- uploads/
|  |- documents/
|  `- vehicles/
|- webhooks/
|  `- stripe.php
|- api.php
|- dashboard.php
|- login.php
|- register.php
|- vehicles.php
`- vehicle.php
```

`vendor/` is only for Composer packages such as PHPMailer and Stripe PHP SDK. It is not student-written code.

## Demo Accounts

All demo passwords are `password123`.

- User: `user@test.com`
- Company: `company@test.com`
- Agent: `agent@test.com`
- Admin: `admin@test.com`

## Setup

1. Import `database/schema.sql`.
2. Import `database/seed.sql`.
3. Update SMTP values in `includes/config.php`.
4. Open `http://localhost/vehicle-rental-system/index.php`.

Use only these two SQL files for viva and setup. The phpMyAdmin full export is only a backup, not the clean project setup.

For an existing Sprint 1 database, run this once:

```bash
C:\Users\lenovo\OneDrive\Documents\XAMPP\mysql\bin\mysql.exe -u root vehicle_rental_system < database\sprint2_booking_payments_update.sql
```

## Email Setup

OTP email uses Gmail SMTP through PHPMailer. In `includes/config.php`, replace the demo values:

```php
define('MAIL_USERNAME', 'your-real-gmail@gmail.com');
define('MAIL_PASSWORD', 'your-16-character-app-password');
define('MAIL_FROM', 'your-real-gmail@gmail.com');
```

Use a Gmail app password, not the normal Gmail login password. If email fails, check `logs/email-error.log`.

## Role Flow

- User browses vehicles and creates bookings.
- Admin approves or rejects company creation, profile update, and delete requests.
- Company sends profile changes for admin approval and manages agents.
- Agent belongs to a company, manages vehicles, sets maintenance blackout dates, and approves or rejects bookings.

## Booking Flow

User selects self-drive or with-driver booking.

- Self-drive requires citizenship/passport and license upload.
- With-driver does not require document upload.
- Agent reviews pending bookings and approves or rejects them.
- Vehicles are blocked during booking conflicts and maintenance blackout dates.

## Sprint 2 API And Stripe Setup

Set these environment variables before testing Stripe:

```bash
APP_PUBLIC_URL=http://localhost/vehicle-rental-system
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
STRIPE_CURRENCY=npr
```

The existing browser flow still uses the same User, Company, Agent, and Admin pages. Sprint 2 adds JSON APIs beside that flow.

### Login For JWT

```bash
curl -X POST "http://localhost/vehicle-rental-system/api.php?action=login" ^
  -H "Content-Type: application/json" ^
  -d "{\"login\":\"user@test.com\",\"password\":\"password123\"}"
```

Copy the returned `jwt`.

### Create Booking API

```bash
curl -X POST "http://localhost/vehicle-rental-system/api/bookings/" ^
  -H "Authorization: Bearer YOUR_JWT" ^
  -H "Content-Type: application/json" ^
  -d "{\"vehicle_id\":1,\"start_datetime\":\"2027-04-10 09:00:00\",\"end_datetime\":\"2027-04-12 18:00:00\",\"with_driver\":true,\"payment_method\":\"cash\",\"terms_accepted\":true}"
```

Expected response includes booking id, total price, `payment_method`, and `payment_status`. Use `payment_method: "stripe"` to receive a Stripe `checkout_url`.

### Booked And Blocked Dates API

```bash
curl "http://localhost/vehicle-rental-system/api/vehicles/booked_dates.php?vehicle_id=1" ^
  -H "Authorization: Bearer YOUR_JWT"
```

The response separates `bookings` and `availability_blocks`, and all date ranges include ISO datetimes.

### Maintenance API

Use an agent/company/admin JWT:

```bash
curl -X POST "http://localhost/vehicle-rental-system/api/maintenance/" ^
  -H "Authorization: Bearer AGENT_OR_ADMIN_JWT" ^
  -H "Content-Type: application/json" ^
  -d "{\"vehicle_id\":1,\"title\":\"Brake service\",\"start_datetime\":\"2027-05-01 09:00:00\",\"end_datetime\":\"2027-05-02 18:00:00\",\"status\":\"scheduled\"}"
```

Scheduled and in-progress maintenance creates or updates an `availability_blocks` row, so booking conflicts respect maintenance dates.

### Stripe Webhook

```bash
stripe listen --forward-to http://localhost/vehicle-rental-system/webhooks/stripe.php
```

Handled events:

- `payment_intent.succeeded` sets `bookings.payment_status = paid`
- `payment_intent.payment_failed` and `payment_intent.canceled` set `bookings.payment_status = failed`
- `checkout.session.completed` stores payment intent data and updates payment status

## Vehicle Categories

Vehicles use two simple tables:

- `vehicle_categories`: Bike, Car, SUV, Van, Truck
- `vehicle_types`: Motorcycle, Scooter, Sedan, Hatchback, Coupe, Compact SUV, Full-size SUV, Mini Van, Passenger Van, Pickup Truck, Cargo Truck

## Viva Notes

- Session is used for normal website login.
- Login accepts either email or phone, but phone numbers must be unique.
- JWT is used only for API access.
- Refresh token is stored in database and used to request a new JWT.
- OTP is sent by email with expiry and resend delay.
- Search uses SQL `LIKE` on vehicle name, company name and location.
- Company accounts must be approved by Admin after OTP verification.
- Blackout dates are checked in the vehicle listing API and again before booking.

## Suggested Commit Messages

- `feat: add sprint 2 booking API`
- `feat: add stripe checkout and webhook payment status`
- `feat: sync maintenance records to availability blocks`
- `docs: document sprint 2 API testing`
