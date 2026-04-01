# JOBRA — Backend Startup Commands

Follow these steps to run the backend for the ATS Resume Optimizer.

## 🚀 Easy Way (PowerShell)
Right-click `run_backend.ps1` and select "Run with PowerShell".

---

## 🛠️ Manual Way (Terminal)

1.  **Navigate to the backend directory:**
    ```powershell
    cd ATS-Data
    ```

2.  **Activate the Virtual Environment:**
    ```powershell
    .\venv-jobra\Scripts\activate
    ```

3.  **Start the Server:**
    ```powershell
    uvicorn main:app --host 127.0.0.1 --port 8000 --reload
    ```

---

## 📝 Troubleshooting

- **Python Version:** This environment was built for **Python 3.14.3**. If you use a different version, you may need to recreate the `venv-jobra`.
- **Port Conflict:** If port 8000 is taken, use `--port 8001` and update `frontend/src/services/api.js`.
- **Missing Dependencies:** Run `pip install -r requirements.txt` inside the activated environment.
