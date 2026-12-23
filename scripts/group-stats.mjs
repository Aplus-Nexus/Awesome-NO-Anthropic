import { readFile } from "node:fs/promises";
const projects = JSON.parse(await readFile(new URL("../data/projects.json", import.meta.url), "utf8"));
const groups = JSON.parse(await readFile(new URL("../data/groups.json", import.meta.url), "utf8"));
const roles = new Set(["core_action","migration_reference","statement_evidence","disambiguation"]);
const groupIds = new Set(groups.map((group) => group.id));
const seen = new Set();
for (const project of projects) {
  if (!project.slug || seen.has(project.slug)) throw new Error("Missing or duplicate slug " + project.slug);
  seen.add(project.slug);
  if (!roles.has(project.role)) throw new Error("Unsupported role " + project.role);
  if (!Array.isArray(project.action_type) || project.action_type.length === 0) throw new Error("Missing action_type " + project.slug);
  for (const type of project.action_type) if (!groupIds.has(type)) throw new Error("Unknown action_type " + type);
  if (project.role === "disambiguation" && project.verification_status !== "disambiguation") throw new Error("Disambiguation status required " + project.slug);
}
const rows = groups.map((group) => {
  const inLayer = projects.filter((project) => project.action_type.includes(group.id));
  const bulkOwners = new Set();
  for (const project of inLayer) {
    if (!Number.isFinite(project.owner_bulk_relicense_count) || project.owner_bulk_relicense_count <= 1) continue;
    try {
      const url = new URL(project.repo_url);
      if (url.hostname === "github.com") {
        const owner = url.pathname.split("/").filter(Boolean)[0];
        if (owner) bulkOwners.add(owner.toLowerCase());
      }
    } catch {}
  }
  return {
    group: group.id,
    core_action_count: inLayer.filter((project) => project.role === "core_action").length,
    migration_reference_count: inLayer.filter((project) => project.role === "migration_reference").length,
    statement_evidence_count: inLayer.filter((project) => project.role === "statement_evidence").length,
    disambiguation_count: inLayer.filter((project) => project.role === "disambiguation").length,
    bulk_relicense_owner_count: bulkOwners.size,
    bulk_relicense_owner_data_status: bulkOwners.size ? "from_seed_data" : "not_supplied"
  };
});
console.log(JSON.stringify({
  project_count: projects.length,
  total_action_count: projects.filter((project) => project.role === "core_action").length,
  migration_reference_count: projects.filter((project) => project.role === "migration_reference").length,
  statement_evidence_count: projects.filter((project) => project.role === "statement_evidence").length,
  disambiguation_count: projects.filter((project) => project.role === "disambiguation").length,
  note: "migration_reference 与 statement_evidence 不计入总行动数，disambiguation 永不计入行动数。",
  groups: rows
}, null, 2));
