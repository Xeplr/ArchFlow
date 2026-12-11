# Material rates, vendor page and RFQ — full plan

Status: **built 11 Dec 2026** in `ui/public/archflow/app.html` (marked XEPLR 2026-12-11; `MR` module + Materials tab, RFQ tab, Vendors). Not pushed to GitHub yet.
Pictures of the agreed output are in this folder:
`rate-mock.png` (Global Library materials), `vendor-mock.png` (vendor page), `rfq-mock.png` (project RFQ tab).

---

## 1. The problem

Material prices go up and down all the time. The architect has to give the client a rough cost
before vendors are asked, and later has to judge whether a vendor's price is fair.
Today the app cannot do either:

- Global Library → Materials shows only material, specification and unit. No rate.
- The Vendors tab is only a contact list. No prices, no history.
- The project RFQ tab starts empty and has nothing to compare a vendor's price with.

## 2. The idea in one line

**Every material keeps a price range (low – high). It starts with the architect's own rate and
then learns from every vendor quote entered in an RFQ.**

One quote, entered once, is used in three places: the material's range, the vendor's page and the
RFQ comparison.

## 3. The flow

```
Global Library → My Library → work item → Materials
   architect sets a first rate range (optional)
        ↓
Project → RFQ → New RFQ → links the RFQ to a library material (optional)
   unit + specifications filled in, expected cost shown
        ↓
Vendor's quote is entered
   per-unit price worked out, compared with the range
   price added to the material's price history
        ↓
The material's range is worked out again by itself
        ↓
Vendor's page shows their rates, their RFQ history and how they compare
```

Every step stays optional and can be done in any order (ArchFlow decoupled rule):
an RFQ without a material works exactly as today; a material without a rate shows "+ Add rate".

---

## 4. Pages and fields

### 4.1 Global Library → My Library → work item → Materials tab

| Column | What it shows |
|---|---|
| Material | Name + specification (as today) |
| Unit | As today |
| Rate range | e.g. ₹440 – ₹480; empty → "+ Add rate" button |
| Based on | "3 vendor quotes" / "1 vendor quote" / "Your rate", + how long ago |
| Old rate tag | shown when the newest price is older than 30 days |
| View button | opens the material popup (4.2) |

Note under the table: "Rates are your own. Every vendor quote you enter in an RFQ updates the range here."

- **ArchFlow Library** tab: no rates shown; a line says "Rates are your own: click Customize to add
  your rates in My Library." (ArchFlow Library is the same for every firm; prices differ by city and firm.)
- **Client Library**: rates shown read-only.

### 4.2 Material popup ("View")

- Title: material name, specification, unit.
- Big range: ₹440 – ₹480 per sq. ft., with a bar and the expected middle value.
- "How this range was made": 2–3 plain lines (how many quotes, the monthly trend, the ± margin).
- Price history table: date · vendor (or "Your rate") · project · rate.
- Quick estimate for a client: Quantity box → ₹low total – ₹high total.
- Buttons: **Change my rate** (form: Low rate, High rate), **Done**.

### 4.3 Global Library → Vendors (list)

Existing columns stay (Vendor, What they supply, Phone, Email, City, WhatsApp/Edit/Delete). Two are added:

| New column | What it shows |
|---|---|
| Quotes given | number of quotes + "chosen N times" |
| Price vs your range | "Usually 2% below" / "Usually 9% above" / "Within range" / "No quotes yet" |

The vendor name becomes a link to the vendor page (4.4).

### 4.4 Vendor page (new)

- Header: initial, name, what they supply, city, phone, email; buttons WhatsApp, Edit; back to Vendors.
- 3 boxes: Quotes given · Chosen (N of M) · Price vs your range.
- **Rates this vendor quoted**: material · their last rate (date, project) · your range · compared.
- **RFQ history**: project · item + quantity · quote · result (Chosen / Not chosen / Waiting · N days).
- Nothing on this page is typed in; everything comes from RFQ quotes.

### 4.5 Project → RFQ tab

Each RFQ card:
- Green strip when linked: "Library: Italian marble · Expected ₹10.6 L – ₹11.5 L (₹440 – ₹480 per sq. ft.)".
- Not linked: grey strip "Not linked to a library material, so no expected range."
- Vendor table gets two columns: **Per unit** (quote ÷ quantity) and **Compared to range**
  (Within range / ₹X above / ₹X below).
- Everything else stays as today: status, Change vendors, Send RFQ, WhatsApp, Enter quote, Choose, Edit, Delete, "Lowest".

### 4.6 New RFQ / Edit RFQ form

Fields as today, plus one:

| Field | Note |
|---|---|
| What do you need a price for? | as today, required |
| **Library material** (optional, new) | list of materials from My Library; choosing one fills Unit and Specifications and shows the range |
| Quantity, Unit | as today |
| Expected cost (shown, not typed) | quantity × range, appears when a material is linked and quantity is filled |
| Specifications, Reply by, Phase | as today |

### 4.7 Enter quote form

Fields as today (Amount, Delivery days, Note). Added, shown live while typing:
"= ₹455 per sq. ft." + "Within your range ₹440 – ₹480" (or above / below).
Line at the bottom: "Saving adds ₹455 to the price history of Italian marble."

### 4.8 Phone (≈390 px)

All tables above become cards on a phone (material cards, vendor cards, quote cards), as in the pictures.

---

## 5. Data (what is saved where)

- **Only the architect's own rate is saved**, per firm, in the profile, keyed by material name (lower case),
  so the same material in two work items shares one range:
  ```
  profile.matRates = { "italian marble": { lo: 400, hi: 450, unit: "sq. ft.", at: "2026-09-02" } }
  ```
- **RFQ** gets one new field: `mat` (the material key). Empty = not linked.
- **Vendor prices are never copied.** Price history = every quote in every project's RFQs whose RFQ has
  `mat` and a quantity (`rate = amount ÷ quantity`), read fresh each time. So editing or deleting a quote
  or an RFQ is reflected at once, and the data can never disagree (simpler than the first idea of a saved `hist`).
- Vendor page numbers are read from RFQs + `hist`; nothing extra is saved.
- Storage goes through the existing `/api/archflow/state` → `af_*` tables (new fields land in
  `af_values` / `af_nodes`), no new migration needed.

## 6. How the range is worked out

1. Take vendor quotes from the last 6 months (at most the newest 8).
2. **0 quotes** → use the architect's own rate. None → "+ Add rate".
3. **1 quote** → own rate stretched to include that quote; with no own rate, the quote ± 5%.
4. **2 or more quotes** →
   - middle = average with newer quotes counting more (newest weight n, oldest weight 1);
   - trend = how much the price moved per month across these quotes, added up to today;
   - margin = how much quotes differ from each other (at least 5% of the middle);
   - range = middle ± margin, rounded.
5. **Old rate** tag when the newest price is older than 30 days.
6. Vendor "Price vs your range" = average of that vendor's (quote − range middle) ÷ middle, in %.

## 7. Why this, and not something else

- **Materials tab** – material and unit already live there; a rate always belongs to a unit.
- **My Library, not ArchFlow Library** – prices differ by city and firm; ArchFlow Library is shared by all.
- **First rate by hand** – at the start there is no price history.
- **Learn from RFQ quotes** – your own vendor, your city, today's price is the truest rate.
- **A range, not one rate** – prices move; a range is honest and avoids surprises for the client.
- **Not internet / market prices** – no reliable public source for Indian building material prices;
  they differ by city, brand and shop.
- **Not AI prediction** – needs a lot of data that does not exist at the start, and cannot explain
  itself; "average of your last 3 quotes + trend" can be told to a client in one line.

## 8. Not in this plan (later, only if asked)

- Sending the rough estimate to the client and recording the client's "yes".
- Client's item-wise wishes (flooring, kitchen …) feeding the RFQ.
- Vendor filling the quote through a no-login link; reminders; revised quotes; GST / validity fields;
  multi-item BOQ RFQ; work order after choosing.
- Quote "Valid till" date (mentioned in discussion, not in the pictures).

## 9. Build order (one part at a time, user says go)

1. Materials tab rates + material popup (4.1, 4.2) + data `matRates`.
2. RFQ link to a material, expected cost, quote → history, compared column (4.5–4.7).
3. Vendors list columns + vendor page (4.3, 4.4).
4. Phone check of every part at 390 px.

All edits in `ui/public/archflow/app.html`, marked XEPLR, old lines kept commented.
