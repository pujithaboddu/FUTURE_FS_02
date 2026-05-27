<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Mini CRM System</title>
  <link rel="stylesheet" href="style.css"/>
</head>
<body>

<nav>
  <div class="logo">📋 Mini CRM</div>
  <span class="tagline">Client Lead Manager</span>
</nav>

<section class="form-section">
  <h2>Add New Lead</h2>
  <div class="form-grid">
    <input type="text" id="leadName" placeholder="Client Name" />
    <input type="email" id="leadEmail" placeholder="Email Address" />
    <input type="text" id="leadSource" placeholder="Source (Website/Referral)" />
    <select id="leadStatus">
      <option value="New">New</option>
      <option value="Contacted">Contacted</option>
      <option value="Converted">Converted</option>
    </select>
    <input type="text" id="leadNotes" placeholder="Notes..." />
    <input type="button" value="+ Add Lead" onclick="addLead()" class="add-btn" />
  </div>
</section>

<section class="filter-section">
  <input type="text" id="searchInput" placeholder="Search by name or email..." oninput="renderLeads()"/>
  <select id="filterStatus" onchange="renderLeads()">
    <option value="All">All Status</option>
    <option value="New">New</option>
    <option value="Contacted">Contacted</option>
    <option value="Converted">Converted</option>
  </select>
</section>

<section class="stats-section">
  <div class="stat-card">
    <div class="stat-number" id="totalCount">0</div>
    <div class="stat-label">Total Leads</div>
  </div>
  <div class="stat-card">
    <div class="stat-number" id="newCount">0</div>
    <div class="stat-label">New</div>
  </div>
  <div class="stat-card">
    <div class="stat-number" id="contactedCount">0</div>
    <div class="stat-label">Contacted</div>
  </div>
  <div class="stat-card">
    <div class="stat-number" id="convertedCount">0</div>
    <div class="stat-label">Converted</div>
  </div>
</section>

<section class="table-section">
  <h2>All Leads</h2>
  <div class="table-wrapper">
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Email</th>
          <th>Source</th>
          <th>Status</th>
          <th>Notes</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody id="leadsTable"></tbody>
    </table>
  </div>
  <p id="noLeads" style="text-align:center;color:#888;padding:2rem;">
    No leads yet. Add your first lead above!
  </p>
</section>

<footer>
  <p>© 2026 Mini CRM · Built by Pujitha Boddu</p>
</footer>

<script src="script.js"></script>
</body>
</html>