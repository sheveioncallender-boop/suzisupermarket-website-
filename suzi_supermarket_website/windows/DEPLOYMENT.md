# Suzi's signed drawer and till enrollment

Deploy the website repository in CloudPepper. Upgrade `suzi_supermarket_website` to 19.0.1.1.0 and update the existing importable `suzi_pos_till` to 19.0.1.1.0. Finish any current payment before refreshing the POS page.

Sign in to the production instance as an Odoo administrator and download the Windows setup from https://suzisupermarket.spxcorp.site/suzi-qz/windows-setup. Extract the ZIP on the register and follow its README. QZ should identify **Suzi's Supermarket Drawer**. Approve the trusted identity once on each till. Test that Open Drawer opens the correct drawer and a normal sale still prints to the 3nStar.

The package contains the public root certificate. The private signing key stays under the Odoo data directory, in `spxcorp-qz/<database-name-hash>/identity`. Preserve that directory with the instance backup, restrict it to the Odoo service account, and share it across workers serving the same database. The issuing root key is discarded after signing the dedicated leaf. Before the leaf expires (about three years), schedule a replacement identity and re-enroll the tills. Keep the previous private files secure until the replacement is verified.

The default queue matcher accepts the 3nStar RPT004 and POS-80C Windows naming variants. If the till uses a different local queue for this printer, set the Odoo system parameter `suzi_qz.printer` to its exact name. The server accepts printer enumeration and one raw drawer pulse on an open register for its session operator or a POS manager.
