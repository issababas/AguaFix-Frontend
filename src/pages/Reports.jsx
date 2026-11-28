
import { useEffect, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Droplets,
  FileImage,
  ImagePlus,
  LoaderCircle,
  MapPin,
  Phone,
  Plus,
  RefreshCw,
  Send,
  ShieldAlert,
  X,
} from "lucide-react";

import { createReport, getReports } from "../services/api";
import "./Reports.css";

const initialForm = {
  address: "",
  description: "",
  severity: "medium",
  reporterPhone: "",
};

function formatDate(value) {
  if (!value) return "Fecha no disponible";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Fecha no disponible";

  return new Intl.DateTimeFormat("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getSeverityLabel(severity) {
  const labels = {
    low: "Baja",
    medium: "Media",
    high: "Alta",
  };

  return labels[severity] || "No especificada";
}

function Reports({ token }) {
  const [reports, setReports] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [loadingReports, setLoadingReports] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadReports = async () => {
    setLoadingReports(true);
    setError("");

    try {
      const data = await getReports(token);

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.reports)
          ? data.reports
          : Array.isArray(data.data)
            ? data.data
            : [];

      setReports(list);
    } catch (err) {
      setError(err.message || "No fue posible consultar los reportes.");
    } finally {
      setLoadingReports(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  useEffect(() => {
    if (!photo) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(photo);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [photo]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePhotoChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      setError("Selecciona un archivo de imagen válido.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("La fotografía no debe superar los 10 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setPhoto(selectedFile);
  };

  const resetForm = () => {
    setForm(initialForm);
    setPhoto(null);
    setPreview("");
    setShowForm(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!photo) {
      setError("Debes adjuntar una fotografía del problema.");
      return;
    }

    if (!token) {
      setError("Tu sesión no es válida. Inicia sesión nuevamente.");
      return;
    }

    const formData = new FormData();
    formData.append("address", form.address.trim());
    formData.append("description", form.description.trim());
    formData.append("severity", form.severity);
    formData.append("reporterPhone", form.reporterPhone.trim());
    formData.append("photo", photo);

    setSubmitting(true);

    try {
      await createReport(formData, token);

      setSuccess("¡Reporte creado correctamente! La fotografía fue enviada.");

      resetForm();
      await loadReports();
    } catch (err) {
      setError(err.message || "No fue posible crear el reporte.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="reports-page">
      <div className="reports-heading">
        <div>
          <span className="eyebrow">GESTIÓN DE INCIDENCIAS</span>
          <h1>Reportes de AguaFix</h1>
          <p>
            Registra problemas en el servicio de agua y consulta los reportes
            disponibles.
          </p>
        </div>

        <button
          className="new-report-button"
          onClick={() => {
            setError("");
            setSuccess("");
            setShowForm(true);
          }}
        >
          <Plus size={19} />
          Crear reporte
        </button>
      </div>

      {success && (
        <div className="report-message report-success" role="status">
          <CheckCircle2 size={19} />
          <span>{success}</span>
          <button onClick={() => setSuccess("")} aria-label="Cerrar mensaje">
            <X size={17} />
          </button>
        </div>
      )}

      {error && (
        <div className="report-message report-error" role="alert">
          <AlertCircle size={19} />
          <span>{error}</span>
          <button onClick={() => setError("")} aria-label="Cerrar mensaje">
            <X size={17} />
          </button>
        </div>
      )}

      <div className="reports-stats">
        <article className="report-stat-card">
          <div className="report-stat-icon">
            <ClipboardList size={22} />
          </div>
          <div>
            <span>Reportes disponibles</span>
            <strong>{reports.length}</strong>
          </div>
        </article>

        <article className="report-stat-card">
          <div className="report-stat-icon">
            <ShieldAlert size={22} />
          </div>
          <div>
            <span>Gravedad alta</span>
            <strong>
              {reports.filter((report) => report.severity === "high").length}
            </strong>
          </div>
        </article>

        <article className="report-stat-card">
          <div className="report-stat-icon">
            <Droplets size={22} />
          </div>
          <div>
            <span>Gravedad media</span>
            <strong>
              {reports.filter((report) => report.severity === "medium").length}
            </strong>
          </div>
        </article>
      </div>

      <div className="reports-list-heading">
        <div>
          <h2>Reportes registrados</h2>
          <p>Consulta las incidencias disponibles en la plataforma.</p>
        </div>

        <button
          className="refresh-button"
          onClick={loadReports}
          disabled={loadingReports}
        >
          <RefreshCw
            size={17}
            className={loadingReports ? "spinner" : ""}
          />
          Actualizar
        </button>
      </div>

      {loadingReports ? (
        <div className="reports-empty">
          <LoaderCircle className="spinner" size={30} />
          <p>Cargando reportes...</p>
        </div>
      ) : reports.length === 0 ? (
        <div className="reports-empty">
          <div className="empty-icon">
            <ClipboardList size={34} />
          </div>
          <h3>Aún no hay reportes para mostrar</h3>
          <p>
            Cuando se registren incidencias, aparecerán en esta sección.
          </p>
          <button
            className="new-report-button"
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} />
            Crear primer reporte
          </button>
        </div>
      ) : (
        <div className="reports-grid">
          {reports.map((report, index) => (
            <article
              className="report-card"
              key={report._id || report.id || `${report.address}-${index}`}
            >
              {report.photoUrl ? (
                <img
                  className="report-photo"
                  src={report.photoUrl}
                  alt={`Fotografía del reporte en ${report.address || "ubicación reportada"}`}
                  loading="lazy"
                />
              ) : (
                <div className="report-photo-placeholder">
                  <FileImage size={38} />
                  <span>Sin fotografía disponible</span>
                </div>
              )}

              <div className="report-card-content">
                <div className="report-card-top">
                  <span className={`severity-badge severity-${report.severity || "unknown"}`}>
                    {getSeverityLabel(report.severity)}
                  </span>
                  <span className="report-date">
                    <CalendarDays size={14} />
                    {formatDate(report.createdAt)}
                  </span>
                </div>

                <h3>{report.address || "Ubicación no especificada"}</h3>

                <p className="report-description">
                  {report.description || "Sin descripción disponible."}
                </p>

                {report.reporterPhone && (
                  <div className="report-phone">
                    <Phone size={15} />
                    {report.reporterPhone}
                  </div>
                )}

                <div className="report-location">
                  <MapPin size={15} />
                  Incidencia registrada
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {showForm && (
        <div
          className="report-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !submitting) {
              resetForm();
            }
          }}
        >
          <section
            className="report-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-modal-title"
          >
            <div className="report-modal-header">
              <div>
                <span className="eyebrow">NUEVA INCIDENCIA</span>
                <h2 id="report-modal-title">Crear reporte</h2>
                <p>Completa la información del problema.</p>
              </div>

              <button
                className="modal-close-button"
                onClick={resetForm}
                disabled={submitting}
                aria-label="Cerrar formulario"
              >
                <X size={21} />
              </button>
            </div>

            <form className="report-form" onSubmit={handleSubmit}>
              <div className="report-field">
                <label htmlFor="address">Dirección del problema</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="Calle, número, colonia y ciudad"
                  value={form.address}
                  onChange={handleChange}
                  maxLength={250}
                  required
                />
              </div>

              <div className="report-field">
                <label htmlFor="description">Descripción del problema</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe la fuga, daño o problema..."
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={1500}
                  required
                />
              </div>

              <div className="report-form-row">
                <div className="report-field">
                  <label htmlFor="severity">Nivel de gravedad</label>
                  <select
                    id="severity"
                    name="severity"
                    value={form.severity}
                    onChange={handleChange}
                    required
                  >
                    <option value="low">Baja</option>
                    <option value="medium">Media</option>
                    <option value="high">Alta</option>
                  </select>
                </div>

                <div className="report-field">
                  <label htmlFor="reporterPhone">Teléfono de contacto</label>
                  <input
                    id="reporterPhone"
                    name="reporterPhone"
                    type="tel"
                    placeholder="Número telefónico"
                    value={form.reporterPhone}
                    onChange={handleChange}
                    maxLength={25}
                    required
                  />
                </div>
              </div>

              <div className="report-field">
                <label htmlFor="photo">Fotografía del problema</label>
                <label className="photo-upload-area" htmlFor="photo">
                  {preview ? (
                    <img
                      className="photo-preview"
                      src={preview}
                      alt="Vista previa de la fotografía seleccionada"
                    />
                  ) : (
                    <>
                      <div className="photo-upload-icon">
                        <ImagePlus size={27} />
                      </div>
                      <strong>Selecciona una fotografía</strong>
                      <span>Formatos de imagen · Máximo 10 MB</span>
                    </>
                  )}
                </label>
                <input
                  className="photo-input"
                  id="photo"
                  name="photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  required={!photo}
                />
                {photo && (
                  <div className="selected-photo">
                    <FileImage size={16} />
                    <span>{photo.name}</span>
                    <button
                      type="button"
                      onClick={() => setPhoto(null)}
                      aria-label="Quitar fotografía"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>

              <div className="report-form-note">
                <ShieldAlert size={17} />
                <span>
                  Verifica que la información sea correcta antes de enviar.
                </span>
              </div>

              <div className="report-form-actions">
                <button
                  type="button"
                  className="cancel-report-button"
                  onClick={resetForm}
                  disabled={submitting}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="new-report-button"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <LoaderCircle className="spinner" size={18} />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Enviar reporte
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}

export default Reports;
