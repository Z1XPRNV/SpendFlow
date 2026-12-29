# SpendFlow — High-Resolution Screenshot Index

Report-ready screenshot catalog for the **MSBTE K-Scheme Semester 6 Client Side Scripting (`316005`) Microproject — Practical No. 23** (*Personal Budget & Expense Tracker*).

- **Capture Browser:** External Brave Browser (headless CDP, `deviceScaleFactor: 2` Retina PNGs)
- **Desktop Viewport:** `1440 × 900` logical px (`2880 × 1800` viewport / variable full-page height)
- **Mobile Viewport:** `390 × 844` logical px (`780 × 1688` px)
- **Build Under Test:** Production Vite preview (`http://localhost:4173`) with fresh default sample data
- **QA Status:** 12 / 12 passed visual QA (crisp 2× rendering, dark-theme contrast, `SpendFlow PRO` branding verified, zero JS/runtime errors, zero stray repo edits)

## Figure Index

| Figure # | Filename | Dimensions (px) | Size | Suggested Caption (MSBTE Practical 23 Report) | Syllabus CO Mapping (`316005`) |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **Fig. 1** | [`01-overview-dashboard.png`](01-overview-dashboard.png) | `2880 × 3120` | 748.8 KB | Complete SpendFlow Overview dashboard displaying the header, four live KPI summary cards, Monthly Budget Limit bar, New Transaction form, Spending Breakdown, and 9-row transactions ledger. | **CO3, CO4, CO5** — React Context/Hooks (`useState`, `useMemo`), table rendering with unique keys, global CSS & CSS Modules |
| **Fig. 2** | [`02-overview-viewport.png`](02-overview-viewport.png) | `2880 × 1800` | 511.8 KB | Above-the-fold desktop view (`1440 × 900` @ 2×) showing Net Balance (`₹8,840`), Total Income (`₹17,500`), Total Expenses (`₹8,660`), Savings Rate (`51%`), and budget progress (`On track · 72%`). | **CO4, CO5** — Derived KPI computation via `useMemo`, responsive CSS dark-theme layout |
| **Fig. 3** | [`03-form-validation.png`](03-form-validation.png) | `2880 × 1800` | 477.9 KB | Inline client-side form validation triggered on empty submission, displaying accessible red error messages under Title (*"Please enter a short title."*) and Amount (*"Enter a valid amount."*) without browser `alert()` dialogs. | **CO2** — Controlled React inputs and inline validation (`TransactionForm.jsx`) |
| **Fig. 4** | [`04-add-transaction-toast.png`](04-add-transaction-toast.png) | `2880 × 1800` | 521.1 KB | Adding a new expense (*"Lab Manual Printing"*, `₹240`, Education, *"Sem 6 CSS Practical"*) updates KPI cards (`₹8,600` net, `₹8,900` expenses, `74%` budget), prepends the new row, and displays a floating success toast. | **CO2, CO4, CO5** — State updates, `localStorage` persistence (`useEffect`), event handling & toast feedback |
| **Fig. 5** | [`05-search-and-filter.png`](05-search-and-filter.png) | `2880 × 1800` | 426.4 KB | Multi-criteria ledger filtering (`Expenses` + `Education`) showing 2 matching rows, live `Filtered Net` subtotal (`−₹1,690`), `Reset` button, and synchronized active highlight in the Spending Breakdown panel. | **CO3, CO4** — Dynamic filtering/sorting (`TransactionTable.jsx`, `FilterBar.jsx`) and memoized subsets |
| **Fig. 6** | [`06-data-menu-dropdown.png`](06-data-menu-dropdown.png) | `2880 × 1800` | 542.5 KB | Open `Data` utility dropdown providing sample data reload, CSV report export, full-state JSON backup, JSON restore, and two-click confirmed clear-all control. | **CO4, CO5** — `localStorage` serialization, event-driven dropdown UI, client-side file export/import |
| **Fig. 7** | [`07-undo-delete-toast.png`](07-undo-delete-toast.png) | `2880 × 1800` | 483.1 KB | Deleting *"Lab Manual Printing"* immediately updates the ledger to 9 rows (`+₹8,840` net) and triggers a transient floating *"Transaction deleted"* toast with an interactive `Undo` restore button. | **CO4, CO5** — Safe state rollback, transient UI notifications, click event handling |
| **Fig. 8** | [`08-analytics-full.png`](08-analytics-full.png) | `2880 × 2896` | 569.9 KB | Full Analytics tab showcasing the dependency-free SVG Expense Distribution donut chart, Monthly Cash Flow bar chart (Nov vs. Dec), and complete 7-category Spending Breakdown. | **CO4, CO5** — Memoized aggregations, dynamic SVG rendering, list mapping & visual styling |
| **Fig. 9** | [`09-analytics-donut-hover.png`](09-analytics-donut-hover.png) | `2880 × 1800` | 300.9 KB | Interactive hover state on the Expense Distribution donut chart (`Bills` highlighted), dimming inactive segments and updating the dynamic center readout to `Bills`, `₹3,200`, and `37% of total`. | **CO5** — Pointer/hover event handling and conditional SVG/CSS styling |
| **Fig. 10** | [`10-goals-and-templates.png`](10-goals-and-templates.png) | `2880 × 2164` | 523.4 KB | Goals & Quick Add tab showing 1-click Quick Templates and Savings Goals cards after topping up *Mechanical Keyboard* by `+₹500` (`₹3,200` → `₹3,700 / ₹5,500`, `67%`) with a *"Goal progress updated"* toast. | **CO4, CO5** — Reusable card lists with unique `id` keys, live state mutation & `localStorage` sync |
| **Fig. 11** | [`11-new-goal-form.png`](11-new-goal-form.png) | `2880 × 2628` | 570.8 KB | Expanded New Goal form populated with *"Cloud Certification"*, target `4000`, saved `1200`, optional date input, and accent color picker alongside existing goal cards. | **CO2, CO4** — Controlled multi-field form state, dynamic color/date inputs |
| **Fig. 12** | [`12-mobile-overview.png`](12-mobile-overview.png) | `780 × 1688` | 222.3 KB | Mobile responsive Overview layout (`390 × 844` @ 2×) demonstrating stacked KPI cards, wrapped header controls, accessible navigation tabs, and zero horizontal overflow. | **CO5** — Responsive CSS media queries and flexible dark-theme layout |

## QA Notes

- **Brand Consistency:** All 12 screenshots consistently display **SpendFlow PRO** (no legacy references to "Ledger").
- **Console / Network Check:** `0` JavaScript runtime or React page errors across both desktop and mobile capture sessions. The only logged browser resource notice was a `404` for `/favicon.ico` on Vite preview.
- **Minor Existing App-UI Observations (not capture defects):**
  - In `04-add-transaction-toast.png`, the bottom-right `position: fixed` toast overlaps row 2's amount (`Pharmacy & Checkup`) at `1440 × 900`, while the newly added row 1 (*Lab Manual Printing*), KPI totals, and toast remain fully readable.
  - In `10-goals-and-templates.png` and `11-new-goal-form.png`, Quick Template titles truncate cleanly with ellipsis and `+₹12,000` wraps to a second line inside the narrow card width.
- **Testing Alignment (`316314` — Software Testing):** Key flows captured here map directly to `data-testid` hooks used for manual test cases and Selenium WebDriver verification.
