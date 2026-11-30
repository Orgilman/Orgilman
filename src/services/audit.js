// Аудитын бүртгэл (зөвхөн нэмнэ). Өөрчлөлтийн before/after-д зөвхөн төлөв, цаг, ID хадгална.
export function audit(db, { orgId, actor, action, resourceType, resourceId, patientRef = null, changes = null, ip = null, now = new Date() }) {
  db.prepare(`INSERT INTO audit_log
    (timestamp, org_id, actor_type, actor_id, patient_ref, action, resource_type, resource_id, changes, ip_address)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    now.toISOString(), orgId, actor.type, actor.id, patientRef, action, resourceType, resourceId,
    changes ? JSON.stringify(changes) : null, ip,
  );
}
