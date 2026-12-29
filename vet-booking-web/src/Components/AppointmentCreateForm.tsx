import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { type AppointmentFormRequest, type WorkingHoursResponse } from "../types";
import { getJson, sendJson } from "../api";
import { useEffect, useState } from "react";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function AppointmentCreateForm() {
  const navigate = useNavigate();
  const [warning, setWarning] = useState<string | null>(null);
  const [vetHours, setVetHours] = useState<WorkingHoursResponse[]>([]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormRequest>({
    defaultValues: {
      startUtc: "",
      endUtc: "",
      status: 0,
      notes: "",
      examRoom: "",
      petId: undefined,
      vetId: undefined,
      appointmentTypeId: undefined,
    },
  });

  const selectedVetId = watch("vetId");

  useEffect(() => {
    if (!selectedVetId || Number.isNaN(selectedVetId)) {
      setVetHours([]);
      return;
    }

    const loadHours = async () => {
      try {
        const hours = await getJson<WorkingHoursResponse[]>(`/vets/${selectedVetId}/working-hours`);
        setVetHours(hours);
      } catch {
        setVetHours([]);
      }
    };

    loadHours();
  }, [selectedVetId]);

  const onSubmit: SubmitHandler<AppointmentFormRequest> = async (data) => {
    setWarning(null);
    try {
      await sendJson("/Appointment", "POST", data);
      navigate("/appointments");
    } catch (e: any) {
      setWarning(e.message || "Could not schedule appointment at this time.");
    }
  };

  return (
    <div className="max-w-md space-y-4">
      {warning && (
        <div role="alert" className="rounded border border-amber-400 bg-amber-50 p-3 text-amber-900 text-sm">
          <strong>Scheduling Warning:</strong> {warning}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="vetId">Vet Id</label>
          <input
            id="vetId"
            type="number"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.vetId ? "true" : "false"}
            {...register("vetId", {
              required: "Vet is required",
              valueAsNumber: true,
            })}
          />
          {errors.vetId && <p role="alert" className="text-red-700 text-sm">{errors.vetId.message}</p>}

          {vetHours.length > 0 && (
            <div className="mt-2 rounded bg-blue-50 p-2 text-xs text-blue-900">
              <p className="font-semibold">Vet Working Hours:</p>
              <ul className="mt-1 space-y-0.5">
                {vetHours.map((wh) => (
                  <li key={wh.dayOfWeek}>
                    {DAYS[Number(wh.dayOfWeek)] ?? wh.dayOfWeek}: {wh.startTime.slice(0, 5)} - {wh.endTime.slice(0, 5)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="startUtc">Start Time</label>
          <input
            id="startUtc"
            type="datetime-local"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.startUtc ? "true" : "false"}
            {...register("startUtc", {
              required: "Start time is required",
            })}
          />
          {errors.startUtc && <p role="alert" className="text-red-700 text-sm">{errors.startUtc.message}</p>}
        </div>

        <div>
          <label htmlFor="endUtc">End Time</label>
          <input
            id="endUtc"
            type="datetime-local"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.endUtc ? "true" : "false"}
            {...register("endUtc", {
              required: "End time is required",
            })}
          />
          {errors.endUtc && <p role="alert" className="text-red-700 text-sm">{errors.endUtc.message}</p>}
        </div>

        <div>
          <label htmlFor="status">Status</label>
          <input
            id="status"
            type="number"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.status ? "true" : "false"}
            {...register("status", {
              required: "Status is required",
              valueAsNumber: true,
            })}
          />
          {errors.status && <p role="alert" className="text-red-700 text-sm">{errors.status.message}</p>}
        </div>

        <div>
          <label htmlFor="notes">Notes</label>
          <input
            id="notes"
            type="text"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.notes ? "true" : "false"}
            {...register("notes", {
              maxLength: { value: 256, message: "Max 256 characters" },
            })}
          />
          {errors.notes && <p role="alert" className="text-red-700 text-sm">{errors.notes.message}</p>}
        </div>

        <div>
          <label htmlFor="examRoom">Exam Room</label>
          <input
            id="examRoom"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.examRoom ? "true" : "false"}
            {...register("examRoom")}
          />
          {errors.examRoom && <p role="alert" className="text-red-700 text-sm">{errors.examRoom.message}</p>}
        </div>

        <div>
          <label htmlFor="petId">Pet Id</label>
          <input
            id="petId"
            type="number"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.petId ? "true" : "false"}
            {...register("petId", { 
                valueAsNumber: true,
                required: "Pet Id is required", })}
          />
          {errors.petId && <p role="alert" className="text-red-700 text-sm">{errors.petId.message}</p>}
        </div>

        <div>
          <label htmlFor="appointmentTypeId">Appointment Type</label>
          <input
            id="appointmentTypeId"
            type="number"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.appointmentTypeId ? "true" : "false"}
            {...register("appointmentTypeId", {
              required: "Appointment type is required",
              valueAsNumber: true,
            })}
          />
          {errors.appointmentTypeId && (
            <p role="alert" className="text-red-700 text-sm">{errors.appointmentTypeId.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand hover:bg-brand-hover text-white text-center font-bold py-3 px-6 rounded cursor-pointer"
        >
          {isSubmitting ? "Saving..." : "Create Appointment"}
        </button>
      </form>
    </div>
  );
}
