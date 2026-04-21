from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
import models
from routers import patients_router, doctors_router, appointments_router, prescriptions_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # frontend origin (for now allow all)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
models.Base.metadata.create_all(bind=engine)



# Include routers
app.include_router(patients_router, prefix="/patients", tags=["Patients"])
app.include_router(doctors_router, prefix="/doctors", tags=["Doctors"])
app.include_router(appointments_router, prefix="/appointments", tags=["Appointments"])
app.include_router(prescriptions_router, prefix="/prescriptions", tags=["Prescriptions"])


@app.get("/")
def home():
    return {"message": "Hospital Management System - FastAPI"}
