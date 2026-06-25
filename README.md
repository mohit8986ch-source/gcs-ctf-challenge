# CTF Challenge: The Careless Developer

## 1. Challenge Overview
* **Challenge Title:** The Careless Developer
* **Category:** Web Security
* **Difficulty Level:** Easy 
* **Objective:** Discover a hidden development endpoint and manipulate user role parameters to extract the flag.

## 2. Setup Instructions
1. Ensure you have Node.js installed on your computer.
2. Download or clone this repository to your local machine.
3. Open a terminal inside the project folder.
4. Install the required dependencies by running: `npm install express`
5. Start the server by running: `node server.js`
6. The challenge will now be live and accessible at: `http://localhost:3000`

## 3. Challenge Story/Scenario
You have been hired to perform a penetration test on a newly deployed corporate portal. The developers claim the web version is currently disabled and perfectly secure. However, rumors suggest the lead developer carelessly left behind some debugging routes. Can you navigate the shadows of the web server, find the hidden endpoints, and escalate your privileges to capture the flag?

## 4. Flag Location/Logic
The flag is hidden within the `/api/v1/dev-backup` endpoint. The logic requires a URL query parameter named `role` to be strictly set to `admin`. If the role is anything else (or missing), the server defaults to 'guest' and denies access.
* **Valid Flag Format:** `GCS{r0b0t5_4r3_y0ur_b35t_fr13nd5_2026}`

## 5. Expected Solution Path
1. **Reconnaissance:** The participant navigates to `http://localhost:3000`. Viewing the page's source code reveals a hidden HTML comment warning about "web crawlers" and "new endpoints".
2. **Directory Discovery:** Knowing that web crawlers are instructed via a specific file, the participant checks `http://localhost:3000/robots.txt`.
3. **Endpoint Extraction:** The `robots.txt` file reveals a disallowed, hidden directory: `/api/v1/dev-backup`.
4. **Vulnerability Identification:** Navigating to `http://localhost:3000/api/v1/dev-backup` returns a JSON error: `Access Denied. Role 'admin' required... Current role: guest`.
5. **Exploitation (IDOR):** The participant realizes the application assigns roles via URL query parameters. By appending `?role=admin` to the URL (making it `http://localhost:3000/api/v1/dev-backup?role=admin`), the server grants access and reveals the flag.

## 6. Learning Outcomes
* **Information Disclosure:** Understanding the security risks of leaving comments in production HTML and exposing sensitive paths in `robots.txt` files.
* **Insecure Direct Object Reference (IDOR):** Learning how attackers can exploit systems that rely on easily manipulatable client-side parameters (like URL queries) for authentication and role-based access control.