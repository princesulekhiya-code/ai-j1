Write-Host ""
Write-Host "  JOBRA - Starting Backend + Frontend" -ForegroundColor Cyan
Write-Host "  ------------------------------------" -ForegroundColor DarkGray
Write-Host ""

# Start Backend
Write-Host "  [1/2] Starting Backend (FastAPI)..." -ForegroundColor Yellow
$backend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\ATS-Data\ATS-Data-backend'; .\venv-jobra\Scripts\activate; uvicorn main:app --host 127.0.0.1 --port 8000 --reload" -PassThru
Start-Sleep -Seconds 3
Write-Host "  [OK]  Backend running at http://127.0.0.1:8000" -ForegroundColor Green

# Start Frontend
Write-Host "  [2/2] Starting Frontend (Next.js)..." -ForegroundColor Yellow
$frontend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run dev" -PassThru
Start-Sleep -Seconds 3
Write-Host "  [OK]  Frontend running at http://localhost:8081" -ForegroundColor Green

Write-Host ""
Write-Host "  Both servers are running!" -ForegroundColor Cyan
Write-Host "  Backend:  http://127.0.0.1:8000/docs" -ForegroundColor DarkGray
Write-Host "  Frontend: http://localhost:8081" -ForegroundColor DarkGray
Write-Host ""
Write-Host "  Close the terminal windows to stop the servers." -ForegroundColor DarkGray
Write-Host ""
