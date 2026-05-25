<?php
require_once __DIR__ . '/includes/functions.php';
$pageTitle = 'Vehicles';

$search = trim($_GET['search'] ?? '');
$startDate = trim($_GET['start_date'] ?? '');
$endDate = trim($_GET['end_date'] ?? '');
$categoryId = (int) ($_GET['category_id'] ?? 0);
$typeId = (int) ($_GET['type_id'] ?? 0);
$minPrice = (float) ($_GET['min_price'] ?? 0);
$maxPrice = (float) ($_GET['max_price'] ?? 0);
$params = [];
$where = 'WHERE v.status = "available"';

if ($startDate !== '' && $endDate !== '' && strtotime($endDate) >= strtotime($startDate)) {
    $where .= ' AND NOT EXISTS (
        SELECT 1 FROM maintenance m
        WHERE m.vehicle_id = v.id AND ? <= m.end_date AND ? >= m.start_date
    )';
    $params[] = $startDate;
    $params[] = $endDate;

    $where .= ' AND NOT EXISTS (
        SELECT 1 FROM bookings b
        WHERE b.vehicle_id = v.id AND b.status IN ("pending", "approved", "confirmed")
        AND ? <= b.end_date AND ? >= b.start_date
    )';
    $params[] = $startDate;
    $params[] = $endDate;

    $where .= ' AND NOT EXISTS (
        SELECT 1 FROM availability_blocks ab
        WHERE ab.vehicle_id = v.id AND ? <= DATE(ab.end_datetime) AND ? >= DATE(ab.start_datetime)
    )';
    $params[] = $startDate;
    $params[] = $endDate;
} else {
    $where .= ' AND NOT EXISTS (
        SELECT 1 FROM maintenance m
        WHERE m.vehicle_id = v.id AND CURDATE() BETWEEN m.start_date AND m.end_date
    )';

    $where .= ' AND NOT EXISTS (
        SELECT 1 FROM bookings b
        WHERE b.vehicle_id = v.id AND b.status IN ("pending", "approved", "confirmed")
        AND CURDATE() BETWEEN b.start_date AND b.end_date
    )';

    $where .= ' AND NOT EXISTS (
        SELECT 1 FROM availability_blocks ab
        WHERE ab.vehicle_id = v.id AND CURDATE() BETWEEN DATE(ab.start_datetime) AND DATE(ab.end_datetime)
    )';
}

if ($search !== '') {
    $where .= ' AND (v.name LIKE ? OR COALESCE(NULLIF(u.company_name, ""), u.name) LIKE ? OR v.location LIKE ?)';
    $params[] = '%' . $search . '%';
    $params[] = '%' . $search . '%';
    $params[] = '%' . $search . '%';
}

if ($categoryId > 0) {
    $where .= ' AND v.category_id = ?';
    $params[] = $categoryId;
}

if ($typeId > 0) {
    $where .= ' AND v.type_id = ?';
    $params[] = $typeId;
}

if ($minPrice > 0) {
    $where .= ' AND v.self_drive_price >= ?';
    $params[] = $minPrice;
}

if ($maxPrice > 0) {
    $where .= ' AND v.self_drive_price <= ?';
    $params[] = $maxPrice;
}

$vehiclesError = '';

try {
    $vehicles = db_all(
        'SELECT v.*, COALESCE(NULLIF(u.company_name, ""), u.name) AS company_name, c.name AS category_name, t.name AS type_name,
            (SELECT ROUND(AVG(rating), 1) FROM reviews WHERE vehicle_id = v.id AND status = "published") AS average_rating,
            (SELECT COUNT(*) FROM reviews WHERE vehicle_id = v.id AND status = "published") AS review_count
     FROM vehicles v JOIN users u ON u.id = v.company_id
     JOIN vehicle_categories c ON c.id = v.category_id
     JOIN vehicle_types t ON t.id = v.type_id
     ' . $where . '
     ORDER BY v.id DESC',
        $params
    );
} catch (PDOException $exception) {
    db_log_error($exception, 'vehicles.php vehicle listing');
    $vehicles = [];
    $vehiclesError = 'Vehicles could not be loaded right now. Please try again after a moment.';
}

$categories = db_all('SELECT * FROM vehicle_categories ORDER BY name');
$types = db_all('SELECT * FROM vehicle_types ORDER BY category_id, name');

require __DIR__ . '/includes/header.php';
?>

<section class="section-head">
    <h1>Available vehicles</h1>
    <p>Search by vehicle, company, location, category, type, date and budget.</p>
</section>

<form class="search-bar" method="get" data-search-form>
    <label>
        <span>Search</span>
        <input type="text" name="search" value="<?= e($search) ?>" placeholder="Name, company, location" autocomplete="off">
    </label>
    <label>
        <span>Category</span>
        <select name="category_id" data-category-select>
            <option value="">All categories</option>
            <?php foreach ($categories as $category): ?>
                <option value="<?= e($category['id']) ?>" <?= $categoryId === (int) $category['id'] ? 'selected' : '' ?>><?= e($category['name']) ?></option>
            <?php endforeach; ?>
        </select>
    </label>
    <label>
        <span>Type</span>
        <select name="type_id" data-type-select>
            <option value="">All types</option>
            <?php foreach ($types as $type): ?>
                <option value="<?= e($type['id']) ?>" data-category="<?= e($type['category_id']) ?>" <?= $typeId === (int) $type['id'] ? 'selected' : '' ?>><?= e($type['name']) ?></option>
            <?php endforeach; ?>
        </select>
    </label>
    <label>
        <span>Start date</span>
        <input type="date" name="start_date" value="<?= e($startDate) ?>">
    </label>
    <label>
        <span>End date</span>
        <input type="date" name="end_date" value="<?= e($endDate) ?>">
    </label>
    <label>
        <span>Min price</span>
        <input type="number" min="0" step="100" name="min_price" value="<?= $minPrice > 0 ? e($minPrice) : '' ?>" placeholder="Rs.">
    </label>
    <label>
        <span>Max price</span>
        <input type="number" min="0" step="100" name="max_price" value="<?= $maxPrice > 0 ? e($maxPrice) : '' ?>" placeholder="Rs.">
    </label>
    <button class="btn" type="submit">Search</button>
</form>

<p class="muted" data-result-count><?= count($vehicles) ?> vehicle(s) found</p>
<?php if ($vehiclesError !== ''): ?>
    <div class="alert danger"><?= e($vehiclesError) ?></div>
<?php endif; ?>

<section class="grid cards" data-vehicle-results>
    <?php foreach ($vehicles as $v): ?>
        <article class="vehicle-card">
            <?php if ($v['image']): ?>
                <img src="<?= e(vehicle_image_src($v['image'])) ?>" alt="<?= e($v['name']) ?>">
            <?php else: ?>
                <div class="image-place">No image</div>
            <?php endif; ?>
            <h3><?= e($v['name']) ?></h3>
            <p class="rating-line"><?= e(rating_text($v['average_rating'], $v['review_count'])) ?></p>
            <p><?= e($v['company_name']) ?> | <?= e($v['location']) ?> | <?= e($v['category_name']) ?> - <?= e($v['type_name']) ?></p>
            <p><b><?= e(money($v['self_drive_price'])) ?></b> self-drive</p>
            <p><b><?= e(money($v['with_driver_price'])) ?></b> with driver</p>
            <a class="btn small" href="vehicle.php?id=<?= e($v['id']) ?>">View</a>
        </article>
    <?php endforeach; ?>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
