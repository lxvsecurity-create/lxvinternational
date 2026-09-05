#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================
user_problem_statement: "Premium corporate website (German) for LXV International Security Management, Switzerland. 17 pages, Next.js + Tailwind, MongoDB backend for confidential contact inquiries and career applications (with CV/certificate upload), protected admin inbox."

backend:
  - task: "Health endpoint GET /api/health"
    implemented: true
    working: true
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Returns {status:'ok'}"
      - working: true
        agent: "testing"
        comment: "✅ PASSED - GET /api/health returns 200 with {status:'ok', service:'LXV API', time:ISO}. Endpoint working correctly."
  - task: "Contact inquiry POST /api/contact (JSON)"
    implemented: true
    working: true
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Fields: name*, email*, message*, company, phone, location, service, callback(bool). Validates name/email/message -> 400 with German error. Stores in 'inquiries' collection with uuid id, status 'new', createdAt. Returns 201 {ok, id}."
      - working: true
        agent: "testing"
        comment: "✅ PASSED - All tests successful: (1) Happy path with all fields returns 201 {ok:true, id:uuid}. (2) Missing name returns 400 'Bitte geben Sie Ihren Namen an.' (3) Invalid email returns 400 'Bitte geben Sie eine gültige E-Mail-Adresse an.' (4) Missing message returns 400 'Bitte beschreiben Sie Ihr Anliegen.' All validation errors in German as expected."
  - task: "Career application POST /api/careers (multipart/form-data with files)"
    implemented: true
    working: true
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "multipart fields: name*, email*, category*, phone, location, experience, qualifications, availability, message; files: 'cv' (single), 'certificates' (multiple). Allowed ext .pdf .doc .docx .jpg .jpeg .png, max 10MB -> else 400. Files saved to UPLOAD_DIR (/app/uploads). Stored in 'applications' with files[] metadata. Returns 201 {ok,id,files}."
      - working: true
        agent: "testing"
        comment: "✅ PASSED - All tests successful: (1) Happy path with 1 CV + 2 certificates returns 201 {ok:true, id:uuid, files:3}. Files saved to /app/uploads verified. (2) Submission without files returns 201 {files:0}. (3) Missing category returns 400 'Bitte wählen Sie einen Bereich.' (4) Invalid email returns 400 with German error. (5) Disallowed extensions (.exe, .txt) return 400 'Dateityp X ist nicht erlaubt.' All validation working correctly."
  - task: "Admin endpoints (x-admin-key header or ?key=) GET /api/admin/verify, /inquiries, /applications, /stats, PATCH /api/admin/{inquiries|applications}/{id} status, DELETE same, GET /api/admin/files/{fileId}"
    implemented: true
    working: true
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "ADMIN_KEY in /app/.env = lxv-admin-2025. Without/incorrect key -> 401. PATCH status must be one of new|in_progress|done|archived else 400. Files endpoint streams file with Content-Disposition attachment."
      - working: true
        agent: "testing"
        comment: "✅ PASSED - All admin endpoints working: (1) /admin/verify without key -> 401, wrong key -> 401, correct key -> 200 {ok:true}. (2) /admin/inquiries returns array without _id field, includes id/status/createdAt. (3) /admin/applications returns array with files[] containing id/originalName/kind. (4) /admin/stats returns {inquiries, applications, newInquiries, newApplications} counts. (5) PATCH /inquiries/{id} with valid status updates doc, invalid status -> 400, unknown id -> 404. (6) GET /admin/files/{fileId}?key=... returns 200 with Content-Disposition attachment and correct file bytes. (7) DELETE /applications/{id} returns {ok:true}. All authentication and authorization working correctly."

frontend:
  - task: "All 17 pages render (home, unternehmen, dienstleistungen + 6 service pages, technologie, branchen, academy, founder, karriere, kontakt, impressum, datenschutz) + admin"
    implemented: true
    working: "NA"
    file: "app/**/page.js, components/lxv/*"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Verified 200 via curl. Contact form (data-testid contact-*) and career form (career-*) submit to API. Admin at /admin with key lxv-admin-2025."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 2
  run_ui: false

test_plan:
  current_focus:
    - "Contact inquiry POST /api/contact (JSON)"
    - "Career application POST /api/careers (multipart/form-data with files)"
    - "Admin endpoints"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
  - agent: "main"
    message: "Backend ready for testing. Base URL from NEXT_PUBLIC_BASE_URL in /app/.env. Admin key: lxv-admin-2025 (header x-admin-key). Please test validation errors, happy paths, multipart upload with a small PDF + 2 certificate files, disallowed extension rejection, admin list/stats/patch/delete/file download and 401 without key. Do NOT use curl scripts only — python requests fine."
  - agent: "testing"
    message: "✅ Backend testing complete - ALL 24 TESTS PASSED. Tested: (1) Health endpoint, (2) Contact inquiry with validation (missing name, invalid email, missing message), (3) Career application with files (happy path with 3 files, without files, missing category, invalid email, disallowed extensions .exe/.txt), (4) All admin endpoints (verify with/without key, inquiries list, applications list with files metadata, stats, PATCH status valid/invalid/unknown id, file download with Content-Disposition, DELETE application), (5) Unknown route 404, (6) Files verified in /app/uploads. No critical issues found. Backend API is fully functional and ready for production."
