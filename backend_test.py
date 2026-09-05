#!/usr/bin/env python3
"""
Backend API Test Suite for LXV Security Website
Tests all API endpoints with validation, file uploads, and admin operations
"""

import requests
import json
import io
import os
from typing import Dict, Any

# Configuration
BASE_URL = "https://lxv-security-swiss.preview.emergentagent.com/api"
ADMIN_KEY = "lxv-admin-2025"

# Test results tracking
test_results = {
    "passed": 0,
    "failed": 0,
    "errors": []
}

def log_test(name: str, passed: bool, details: str = ""):
    """Log test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"{status}: {name}")
    if details:
        print(f"   Details: {details}")
    if passed:
        test_results["passed"] += 1
    else:
        test_results["failed"] += 1
        test_results["errors"].append(f"{name}: {details}")
    print()

def create_test_pdf() -> bytes:
    """Create a minimal valid PDF file"""
    return b"""%PDF-1.4
1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj
2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj
3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R/Resources<<>>>>endobj
xref
0 4
0000000000 65535 f
0000000009 00000 n
0000000052 00000 n
0000000101 00000 n
trailer<</Size 4/Root 1 0 R>>
startxref
190
%%EOF"""

def create_test_png() -> bytes:
    """Create a minimal valid PNG file (1x1 transparent pixel)"""
    return bytes([
        0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
        0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
        0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
        0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, 0xC4,
        0x89, 0x00, 0x00, 0x00, 0x0A, 0x49, 0x44, 0x41,
        0x54, 0x78, 0x9C, 0x63, 0x00, 0x01, 0x00, 0x00,
        0x05, 0x00, 0x01, 0x0D, 0x0A, 0x2D, 0xB4, 0x00,
        0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, 0xAE,
        0x42, 0x60, 0x82
    ])

# Store IDs for later tests
inquiry_id = None
application_id = None
file_id = None

print("="*80)
print("LXV Security Backend API Test Suite")
print("="*80)
print(f"Base URL: {BASE_URL}")
print(f"Admin Key: {ADMIN_KEY}")
print("="*80)
print()

# ============================================================================
# TEST 1: Health Endpoint
# ============================================================================
print("TEST 1: Health Endpoint")
print("-"*80)
try:
    response = requests.get(f"{BASE_URL}/health", timeout=10)
    if response.status_code == 200:
        data = response.json()
        if data.get("status") == "ok":
            log_test("GET /api/health returns 200 with status:ok", True, f"Response: {data}")
        else:
            log_test("GET /api/health returns 200 with status:ok", False, f"Missing status:ok in response: {data}")
    else:
        log_test("GET /api/health returns 200 with status:ok", False, f"Status code: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("GET /api/health returns 200 with status:ok", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 2: Contact Inquiry - Happy Path
# ============================================================================
print("TEST 2: Contact Inquiry - Happy Path")
print("-"*80)
try:
    payload = {
        "name": "Max Müller",
        "company": "Schweizer Bank AG",
        "email": "max.mueller@schweizer-bank.ch",
        "phone": "+41 44 123 45 67",
        "location": "Zürich",
        "service": "Personenschutz",
        "message": "Wir benötigen Personenschutz für unsere Führungskräfte während einer wichtigen Konferenz.",
        "callback": True
    }
    response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
    if response.status_code == 201:
        data = response.json()
        if data.get("ok") and data.get("id"):
            inquiry_id = data.get("id")
            log_test("POST /api/contact happy path returns 201 with ok:true and id", True, f"ID: {inquiry_id}")
        else:
            log_test("POST /api/contact happy path returns 201 with ok:true and id", False, f"Response: {data}")
    else:
        log_test("POST /api/contact happy path returns 201 with ok:true and id", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("POST /api/contact happy path returns 201 with ok:true and id", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 3: Contact Inquiry - Validation: Missing Name
# ============================================================================
print("TEST 3: Contact Inquiry - Validation: Missing Name")
print("-"*80)
try:
    payload = {
        "email": "test@example.com",
        "message": "Test message"
    }
    response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
    if response.status_code == 400:
        data = response.json()
        if "error" in data and "Namen" in data["error"]:
            log_test("POST /api/contact missing name returns 400 with German error", True, f"Error: {data['error']}")
        else:
            log_test("POST /api/contact missing name returns 400 with German error", False, f"Response: {data}")
    else:
        log_test("POST /api/contact missing name returns 400 with German error", False, f"Status: {response.status_code}")
except Exception as e:
    log_test("POST /api/contact missing name returns 400 with German error", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 4: Contact Inquiry - Validation: Invalid Email
# ============================================================================
print("TEST 4: Contact Inquiry - Validation: Invalid Email")
print("-"*80)
try:
    payload = {
        "name": "Test User",
        "email": "invalid-email",
        "message": "Test message"
    }
    response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
    if response.status_code == 400:
        data = response.json()
        if "error" in data and "E-Mail" in data["error"]:
            log_test("POST /api/contact invalid email returns 400 with German error", True, f"Error: {data['error']}")
        else:
            log_test("POST /api/contact invalid email returns 400 with German error", False, f"Response: {data}")
    else:
        log_test("POST /api/contact invalid email returns 400 with German error", False, f"Status: {response.status_code}")
except Exception as e:
    log_test("POST /api/contact invalid email returns 400 with German error", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 5: Contact Inquiry - Validation: Missing Message
# ============================================================================
print("TEST 5: Contact Inquiry - Validation: Missing Message")
print("-"*80)
try:
    payload = {
        "name": "Test User",
        "email": "test@example.com",
        "message": ""
    }
    response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
    if response.status_code == 400:
        data = response.json()
        if "error" in data and "Anliegen" in data["error"]:
            log_test("POST /api/contact missing message returns 400 with German error", True, f"Error: {data['error']}")
        else:
            log_test("POST /api/contact missing message returns 400 with German error", False, f"Response: {data}")
    else:
        log_test("POST /api/contact missing message returns 400 with German error", False, f"Status: {response.status_code}")
except Exception as e:
    log_test("POST /api/contact missing message returns 400 with German error", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 6: Career Application - Happy Path with Files
# ============================================================================
print("TEST 6: Career Application - Happy Path with Files")
print("-"*80)
try:
    files = {
        'cv': ('lebenslauf.pdf', io.BytesIO(create_test_pdf()), 'application/pdf'),
        'certificates': [
            ('zertifikat1.pdf', io.BytesIO(create_test_pdf()), 'application/pdf'),
            ('zertifikat2.png', io.BytesIO(create_test_png()), 'image/png')
        ]
    }
    data = {
        'name': 'Hans Schmidt',
        'email': 'hans.schmidt@example.ch',
        'category': 'Security Personnel',
        'phone': '+41 79 123 45 67',
        'location': 'Bern',
        'experience': '10 Jahre Erfahrung im Sicherheitsbereich',
        'qualifications': 'Zertifizierter Personenschützer, Erste-Hilfe-Ausbildung',
        'availability': 'Sofort verfügbar',
        'message': 'Ich interessiere mich für eine Position als Sicherheitsmitarbeiter.'
    }
    
    # Prepare multipart form data
    files_list = [
        ('cv', files['cv']),
        ('certificates', files['certificates'][0]),
        ('certificates', files['certificates'][1])
    ]
    
    response = requests.post(f"{BASE_URL}/careers", data=data, files=files_list, timeout=10)
    if response.status_code == 201:
        resp_data = response.json()
        if resp_data.get("ok") and resp_data.get("id") and resp_data.get("files") == 3:
            application_id = resp_data.get("id")
            log_test("POST /api/careers with files returns 201 with ok:true, id, files:3", True, f"ID: {application_id}, Files: {resp_data.get('files')}")
        else:
            log_test("POST /api/careers with files returns 201 with ok:true, id, files:3", False, f"Response: {resp_data}")
    else:
        log_test("POST /api/careers with files returns 201 with ok:true, id, files:3", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("POST /api/careers with files returns 201 with ok:true, id, files:3", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 7: Career Application - Without Files
# ============================================================================
print("TEST 7: Career Application - Without Files")
print("-"*80)
try:
    data = {
        'name': 'Maria Weber',
        'email': 'maria.weber@example.ch',
        'category': 'Security Personnel',
        'phone': '+41 79 987 65 43',
        'location': 'Basel',
        'message': 'Bewerbung ohne Anhänge'
    }
    
    response = requests.post(f"{BASE_URL}/careers", data=data, timeout=10)
    if response.status_code == 201:
        resp_data = response.json()
        if resp_data.get("ok") and resp_data.get("id") and resp_data.get("files") == 0:
            log_test("POST /api/careers without files returns 201 with files:0", True, f"ID: {resp_data.get('id')}, Files: {resp_data.get('files')}")
        else:
            log_test("POST /api/careers without files returns 201 with files:0", False, f"Response: {resp_data}")
    else:
        log_test("POST /api/careers without files returns 201 with files:0", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("POST /api/careers without files returns 201 with files:0", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 8: Career Application - Validation: Missing Category
# ============================================================================
print("TEST 8: Career Application - Validation: Missing Category")
print("-"*80)
try:
    data = {
        'name': 'Test User',
        'email': 'test@example.com'
    }
    
    response = requests.post(f"{BASE_URL}/careers", data=data, timeout=10)
    if response.status_code == 400:
        resp_data = response.json()
        if "error" in resp_data and "Bereich" in resp_data["error"]:
            log_test("POST /api/careers missing category returns 400 with German error", True, f"Error: {resp_data['error']}")
        else:
            log_test("POST /api/careers missing category returns 400 with German error", False, f"Response: {resp_data}")
    else:
        log_test("POST /api/careers missing category returns 400 with German error", False, f"Status: {response.status_code}")
except Exception as e:
    log_test("POST /api/careers missing category returns 400 with German error", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 9: Career Application - Validation: Invalid Email
# ============================================================================
print("TEST 9: Career Application - Validation: Invalid Email")
print("-"*80)
try:
    data = {
        'name': 'Test User',
        'email': 'invalid-email',
        'category': 'Security Personnel'
    }
    
    response = requests.post(f"{BASE_URL}/careers", data=data, timeout=10)
    if response.status_code == 400:
        resp_data = response.json()
        if "error" in resp_data and "E-Mail" in resp_data["error"]:
            log_test("POST /api/careers invalid email returns 400 with German error", True, f"Error: {resp_data['error']}")
        else:
            log_test("POST /api/careers invalid email returns 400 with German error", False, f"Response: {resp_data}")
    else:
        log_test("POST /api/careers invalid email returns 400 with German error", False, f"Status: {response.status_code}")
except Exception as e:
    log_test("POST /api/careers invalid email returns 400 with German error", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 10: Career Application - Validation: Disallowed Extension (.exe)
# ============================================================================
print("TEST 10: Career Application - Validation: Disallowed Extension (.exe)")
print("-"*80)
try:
    files = {
        'cv': ('malware.exe', io.BytesIO(b'MZ\x90\x00'), 'application/x-msdownload')
    }
    data = {
        'name': 'Test User',
        'email': 'test@example.com',
        'category': 'Security Personnel'
    }
    
    response = requests.post(f"{BASE_URL}/careers", data=data, files=files, timeout=10)
    if response.status_code == 400:
        resp_data = response.json()
        if "error" in resp_data and ("Dateityp" in resp_data["error"] or "erlaubt" in resp_data["error"]):
            log_test("POST /api/careers with .exe file returns 400 with German error", True, f"Error: {resp_data['error']}")
        else:
            log_test("POST /api/careers with .exe file returns 400 with German error", False, f"Response: {resp_data}")
    else:
        log_test("POST /api/careers with .exe file returns 400 with German error", False, f"Status: {response.status_code}")
except Exception as e:
    log_test("POST /api/careers with .exe file returns 400 with German error", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 11: Career Application - Validation: Disallowed Extension (.txt)
# ============================================================================
print("TEST 11: Career Application - Validation: Disallowed Extension (.txt)")
print("-"*80)
try:
    files = {
        'cv': ('document.txt', io.BytesIO(b'Plain text file'), 'text/plain')
    }
    data = {
        'name': 'Test User',
        'email': 'test@example.com',
        'category': 'Security Personnel'
    }
    
    response = requests.post(f"{BASE_URL}/careers", data=data, files=files, timeout=10)
    if response.status_code == 400:
        resp_data = response.json()
        if "error" in resp_data and ("Dateityp" in resp_data["error"] or "erlaubt" in resp_data["error"]):
            log_test("POST /api/careers with .txt file returns 400 with German error", True, f"Error: {resp_data['error']}")
        else:
            log_test("POST /api/careers with .txt file returns 400 with German error", False, f"Response: {resp_data}")
    else:
        log_test("POST /api/careers with .txt file returns 400 with German error", False, f"Status: {response.status_code}")
except Exception as e:
    log_test("POST /api/careers with .txt file returns 400 with German error", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 12: Admin - Verify without Key
# ============================================================================
print("TEST 12: Admin - Verify without Key")
print("-"*80)
try:
    response = requests.get(f"{BASE_URL}/admin/verify", timeout=10)
    if response.status_code == 401:
        log_test("GET /api/admin/verify without key returns 401", True, f"Status: {response.status_code}")
    else:
        log_test("GET /api/admin/verify without key returns 401", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("GET /api/admin/verify without key returns 401", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 13: Admin - Verify with Wrong Key
# ============================================================================
print("TEST 13: Admin - Verify with Wrong Key")
print("-"*80)
try:
    headers = {"x-admin-key": "wrong-key"}
    response = requests.get(f"{BASE_URL}/admin/verify", headers=headers, timeout=10)
    if response.status_code == 401:
        log_test("GET /api/admin/verify with wrong key returns 401", True, f"Status: {response.status_code}")
    else:
        log_test("GET /api/admin/verify with wrong key returns 401", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("GET /api/admin/verify with wrong key returns 401", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 14: Admin - Verify with Correct Key
# ============================================================================
print("TEST 14: Admin - Verify with Correct Key")
print("-"*80)
try:
    headers = {"x-admin-key": ADMIN_KEY}
    response = requests.get(f"{BASE_URL}/admin/verify", headers=headers, timeout=10)
    if response.status_code == 200:
        data = response.json()
        if data.get("ok") == True:
            log_test("GET /api/admin/verify with correct key returns 200 {ok:true}", True, f"Response: {data}")
        else:
            log_test("GET /api/admin/verify with correct key returns 200 {ok:true}", False, f"Response: {data}")
    else:
        log_test("GET /api/admin/verify with correct key returns 200 {ok:true}", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("GET /api/admin/verify with correct key returns 200 {ok:true}", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 15: Admin - Get Inquiries
# ============================================================================
print("TEST 15: Admin - Get Inquiries")
print("-"*80)
try:
    headers = {"x-admin-key": ADMIN_KEY}
    response = requests.get(f"{BASE_URL}/admin/inquiries", headers=headers, timeout=10)
    if response.status_code == 200:
        data = response.json()
        if isinstance(data, list):
            # Check if our inquiry is in the list
            found = any(item.get("id") == inquiry_id for item in data) if inquiry_id else len(data) >= 0
            # Verify no _id field
            has_mongo_id = any("_id" in item for item in data)
            # Verify has required fields
            if data:
                sample = data[0]
                has_fields = all(k in sample for k in ["id", "status", "createdAt"])
            else:
                has_fields = True  # Empty list is ok
            
            if found and not has_mongo_id and has_fields:
                log_test("GET /api/admin/inquiries returns array without _id field", True, f"Found {len(data)} inquiries, includes our test inquiry: {found}")
            else:
                log_test("GET /api/admin/inquiries returns array without _id field", False, f"Found: {found}, Has _id: {has_mongo_id}, Has fields: {has_fields}")
        else:
            log_test("GET /api/admin/inquiries returns array without _id field", False, f"Response is not an array: {data}")
    else:
        log_test("GET /api/admin/inquiries returns array without _id field", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("GET /api/admin/inquiries returns array without _id field", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 16: Admin - Get Applications
# ============================================================================
print("TEST 16: Admin - Get Applications")
print("-"*80)
try:
    headers = {"x-admin-key": ADMIN_KEY}
    response = requests.get(f"{BASE_URL}/admin/applications", headers=headers, timeout=10)
    if response.status_code == 200:
        data = response.json()
        if isinstance(data, list):
            # Find our application
            our_app = next((item for item in data if item.get("id") == application_id), None) if application_id else None
            
            if our_app:
                # Check files array
                files = our_app.get("files", [])
                if len(files) == 3:
                    # Verify file structure
                    file_valid = all(all(k in f for k in ["id", "originalName", "kind"]) for f in files)
                    if file_valid:
                        # Store file_id for later test
                        file_id = files[0]["id"]
                        log_test("GET /api/admin/applications returns array with files[] metadata", True, f"Found application with {len(files)} files, file structure valid")
                    else:
                        log_test("GET /api/admin/applications returns array with files[] metadata", False, f"File structure invalid: {files}")
                else:
                    log_test("GET /api/admin/applications returns array with files[] metadata", False, f"Expected 3 files, got {len(files)}")
            else:
                # If we don't have application_id, just check structure
                if data and "files" in data[0]:
                    log_test("GET /api/admin/applications returns array with files[] metadata", True, f"Found {len(data)} applications with files field")
                else:
                    log_test("GET /api/admin/applications returns array with files[] metadata", False, f"No applications found or missing files field")
        else:
            log_test("GET /api/admin/applications returns array with files[] metadata", False, f"Response is not an array: {data}")
    else:
        log_test("GET /api/admin/applications returns array with files[] metadata", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("GET /api/admin/applications returns array with files[] metadata", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 17: Admin - Get Stats
# ============================================================================
print("TEST 17: Admin - Get Stats")
print("-"*80)
try:
    headers = {"x-admin-key": ADMIN_KEY}
    response = requests.get(f"{BASE_URL}/admin/stats", headers=headers, timeout=10)
    if response.status_code == 200:
        data = response.json()
        required_fields = ["inquiries", "applications", "newInquiries", "newApplications"]
        has_all_fields = all(k in data for k in required_fields)
        all_numbers = all(isinstance(data.get(k), int) for k in required_fields)
        
        if has_all_fields and all_numbers:
            log_test("GET /api/admin/stats returns counts", True, f"Stats: {data}")
        else:
            log_test("GET /api/admin/stats returns counts", False, f"Missing fields or wrong types: {data}")
    else:
        log_test("GET /api/admin/stats returns counts", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("GET /api/admin/stats returns counts", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 18: Admin - PATCH Inquiry Status (Valid)
# ============================================================================
print("TEST 18: Admin - PATCH Inquiry Status (Valid)")
print("-"*80)
if inquiry_id:
    try:
        headers = {"x-admin-key": ADMIN_KEY, "Content-Type": "application/json"}
        payload = {"status": "in_progress"}
        response = requests.patch(f"{BASE_URL}/admin/inquiries/{inquiry_id}", json=payload, headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("status") == "in_progress" and data.get("id") == inquiry_id:
                log_test("PATCH /api/admin/inquiries/{id} with valid status returns updated doc", True, f"Status updated to: {data.get('status')}")
            else:
                log_test("PATCH /api/admin/inquiries/{id} with valid status returns updated doc", False, f"Response: {data}")
        else:
            log_test("PATCH /api/admin/inquiries/{id} with valid status returns updated doc", False, f"Status: {response.status_code}, Body: {response.text}")
    except Exception as e:
        log_test("PATCH /api/admin/inquiries/{id} with valid status returns updated doc", False, f"Exception: {str(e)}")
else:
    log_test("PATCH /api/admin/inquiries/{id} with valid status returns updated doc", False, "No inquiry_id available from previous tests")

# ============================================================================
# TEST 19: Admin - PATCH Inquiry Status (Invalid)
# ============================================================================
print("TEST 19: Admin - PATCH Inquiry Status (Invalid)")
print("-"*80)
if inquiry_id:
    try:
        headers = {"x-admin-key": ADMIN_KEY, "Content-Type": "application/json"}
        payload = {"status": "invalid_status"}
        response = requests.patch(f"{BASE_URL}/admin/inquiries/{inquiry_id}", json=payload, headers=headers, timeout=10)
        if response.status_code == 400:
            data = response.json()
            if "error" in data:
                log_test("PATCH /api/admin/inquiries/{id} with invalid status returns 400", True, f"Error: {data['error']}")
            else:
                log_test("PATCH /api/admin/inquiries/{id} with invalid status returns 400", False, f"Response: {data}")
        else:
            log_test("PATCH /api/admin/inquiries/{id} with invalid status returns 400", False, f"Status: {response.status_code}, Body: {response.text}")
    except Exception as e:
        log_test("PATCH /api/admin/inquiries/{id} with invalid status returns 400", False, f"Exception: {str(e)}")
else:
    log_test("PATCH /api/admin/inquiries/{id} with invalid status returns 400", False, "No inquiry_id available from previous tests")

# ============================================================================
# TEST 20: Admin - PATCH Inquiry Status (Unknown ID)
# ============================================================================
print("TEST 20: Admin - PATCH Inquiry Status (Unknown ID)")
print("-"*80)
try:
    headers = {"x-admin-key": ADMIN_KEY, "Content-Type": "application/json"}
    payload = {"status": "done"}
    fake_id = "00000000-0000-0000-0000-000000000000"
    response = requests.patch(f"{BASE_URL}/admin/inquiries/{fake_id}", json=payload, headers=headers, timeout=10)
    if response.status_code == 404:
        log_test("PATCH /api/admin/inquiries/{unknown_id} returns 404", True, f"Status: {response.status_code}")
    else:
        log_test("PATCH /api/admin/inquiries/{unknown_id} returns 404", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("PATCH /api/admin/inquiries/{unknown_id} returns 404", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 21: Admin - GET File Download
# ============================================================================
print("TEST 21: Admin - GET File Download")
print("-"*80)
if file_id:
    try:
        response = requests.get(f"{BASE_URL}/admin/files/{file_id}?key={ADMIN_KEY}", timeout=10)
        if response.status_code == 200:
            # Check Content-Disposition header
            content_disp = response.headers.get("Content-Disposition", "")
            has_attachment = "attachment" in content_disp
            has_content = len(response.content) > 0
            
            if has_attachment and has_content:
                log_test("GET /api/admin/files/{fileId}?key=... returns 200 with attachment", True, f"Content-Disposition: {content_disp}, Size: {len(response.content)} bytes")
            else:
                log_test("GET /api/admin/files/{fileId}?key=... returns 200 with attachment", False, f"Has attachment: {has_attachment}, Has content: {has_content}")
        else:
            log_test("GET /api/admin/files/{fileId}?key=... returns 200 with attachment", False, f"Status: {response.status_code}, Body: {response.text[:200]}")
    except Exception as e:
        log_test("GET /api/admin/files/{fileId}?key=... returns 200 with attachment", False, f"Exception: {str(e)}")
else:
    log_test("GET /api/admin/files/{fileId}?key=... returns 200 with attachment", False, "No file_id available from previous tests")

# ============================================================================
# TEST 22: Admin - DELETE Application
# ============================================================================
print("TEST 22: Admin - DELETE Application")
print("-"*80)
if application_id:
    try:
        headers = {"x-admin-key": ADMIN_KEY}
        response = requests.delete(f"{BASE_URL}/admin/applications/{application_id}", headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("ok") == True:
                log_test("DELETE /api/admin/applications/{id} returns {ok:true}", True, f"Response: {data}")
            else:
                log_test("DELETE /api/admin/applications/{id} returns {ok:true}", False, f"Response: {data}")
        else:
            log_test("DELETE /api/admin/applications/{id} returns {ok:true}", False, f"Status: {response.status_code}, Body: {response.text}")
    except Exception as e:
        log_test("DELETE /api/admin/applications/{id} returns {ok:true}", False, f"Exception: {str(e)}")
else:
    log_test("DELETE /api/admin/applications/{id} returns {ok:true}", False, "No application_id available from previous tests")

# ============================================================================
# TEST 23: Unknown Route
# ============================================================================
print("TEST 23: Unknown Route")
print("-"*80)
try:
    response = requests.get(f"{BASE_URL}/foo", timeout=10)
    if response.status_code == 404:
        log_test("GET /api/foo returns 404", True, f"Status: {response.status_code}")
    else:
        log_test("GET /api/foo returns 404", False, f"Status: {response.status_code}, Body: {response.text}")
except Exception as e:
    log_test("GET /api/foo returns 404", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 24: Verify Files Exist in /app/uploads
# ============================================================================
print("TEST 24: Verify Files Exist in /app/uploads")
print("-"*80)
try:
    upload_dir = "/app/uploads"
    if os.path.exists(upload_dir):
        files = os.listdir(upload_dir)
        if len(files) >= 3:  # We uploaded 3 files (1 CV + 2 certificates)
            log_test("Files exist in /app/uploads directory", True, f"Found {len(files)} files in {upload_dir}")
        else:
            log_test("Files exist in /app/uploads directory", False, f"Expected at least 3 files, found {len(files)}")
    else:
        log_test("Files exist in /app/uploads directory", False, f"Directory {upload_dir} does not exist")
except Exception as e:
    log_test("Files exist in /app/uploads directory", False, f"Exception: {str(e)}")

# ============================================================================
# SUMMARY
# ============================================================================
print("="*80)
print("TEST SUMMARY")
print("="*80)
print(f"Total Tests: {test_results['passed'] + test_results['failed']}")
print(f"Passed: {test_results['passed']}")
print(f"Failed: {test_results['failed']}")
print()

if test_results['failed'] > 0:
    print("FAILED TESTS:")
    print("-"*80)
    for error in test_results['errors']:
        print(f"  • {error}")
    print()
    exit(1)
else:
    print("✅ ALL TESTS PASSED!")
    exit(0)
