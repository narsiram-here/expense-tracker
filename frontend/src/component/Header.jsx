import React from "react";
import "../styles/header.css";
import { CgProfile } from "react-icons/cg";

const Header = ({ searchTerm, onSearchChange, month, onMonthChange }) => (
  <header className="app-header">
    <div className="brand">
      <span className="brand-logo">QL</span>
      <div>
        <strong>QuickLedger</strong>
        <small>Expense Tracker</small>
      </div>
    </div>

    <div className="header-controls">
      <input
        type="search"
        placeholder="Search expenses..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        value={month}
        onChange={(event) => onMonthChange(event.target.value)}
      >
        <option value="">All months</option>
        <option value="2026-12">December 2026</option>
        <option value="2026-11">November 2026</option>
        <option value="2026-10">October 2026</option>
        <option value="2026-09">September 2026</option>
        <option value="2026-08">August 2026</option>
        <option value="2026-07">July 2026</option>
        <option value="2026-06">June 2026</option>
        <option value="2026-05">May 2026</option>
        <option value="2026-04">April 2026</option>
        <option value="2026-03">March 2026</option>
        <option value="2026-02">February 2026</option>
        <option value="2026-01">January 2026</option>
      </select>

      <button type="button">Export PDF</button>
      <span className="user-name">
        <CgProfile />
      </span>
    </div>
  </header>
);

export default Header;
