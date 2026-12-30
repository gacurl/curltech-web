# Security baseline

This baseline defines security requirements for the CurlTech commercial website and a repeatable procedure for assessing them under [Issue #106](https://github.com/gacurl/curltech-web/issues/106). It covers the repository, development and review workflow, AI-assisted work, software supply chain, release path, and website recovery dependencies. The requirements below describe expected controls. Implementation and enforcement are verified separately through current evidence.

## Required controls

| Area | Requirement |
| --- | --- |
| Repository governance | Confirm repository visibility and ownership. Review administrative access, collaborators, installed apps, and integrations for least privilege. Require review and passing checks before changes reach the default branch. Restrict and account for bypass authority. Require independent review of changes to workflows, rules, and security policy. |
| AI authority | Scope agents to the approved issue, branch, workspace, and tools. Restrict access to credentials, unrelated repositories, and operational systems. Require human authorization for external writes, privileged changes, and production actions. Keep agent-authored changes subject to independent review and required checks. Follow the [repository instructions](../../AGENTS.md). |
| CI and supply chain | Review execution triggers and trust boundaries. Give jobs and integrations only the permissions they need. Protect release jobs and credentials from untrusted contributions. Use locked dependencies, immutable references for third-party automation, and approved dependency changes. Require build, dependency review, and applicable security checks. Assign an owner to triage and remediate vulnerability reports. |
| Secrets and sensitive data | Keep credentials and confidential data out of tracked files, logs, and public artifacts. Protect local credential files from accidental commits. Use scoped credentials and managed secret storage, with separate access for development, previews, and production. Maintain secret scanning, push protection, and procedures for triage, revocation, and rotation. |
| Deployment authorization | Obtain explicit owner approval for the production action and target. Verify the deployment gate separately from code approval. Promote a reviewed revision and identifiable artifact through an authorized release path. Keep production isolated from previews and unrelated services. Verify approved destinations for any customer-facing payment links before release. |
| Recovery | Retain a known-good artifact or revision and its restoration instructions. Define rollback authority, triggers, and service checks. Rehearse recovery in an authorized setting and verify the restored service. |
| DNS and TLS | Restrict domain, DNS, and certificate administration. Verify delegation, relevant DNS integrity and certificate policy, certificate validity and renewal, and dependencies before changes. Approve DNS authority changes and website cutovers separately, with a restoration plan for each. |
| Monitoring | Monitor website availability, certificate expiry, and unexpected DNS changes. Assign responders, define escalation, and periodically verify alert delivery through authorized checks. |

## Repeatable verification

1. Confirm the repository, revision, and assessment scope. Review the repository instructions and prior baselines from [#16](https://github.com/gacurl/curltech-web/issues/16) and [#27](https://github.com/gacurl/curltech-web/issues/27). Use read-only configuration and metadata inspection. Keep intrusive tests and operational changes outside this assessment.
2. Inventory repository roles, integrations, branch rules, required checks, and bypass permissions. Compare declared policy with effective settings. Confirm that agents and untrusted changes cannot authorize their own merges, releases, or changes to verification controls through granted permissions.
3. Review workflow definitions, recent check results, dependency controls, secret scanning and push protection settings, and local credential safeguards. Assess activation, scope, and enforcement separately. Use metadata and safe synthetic filenames without opening credential files or retrieving secret values.
4. Compare deployment policy with effective triggers, approvers, and environment access. Review current recovery evidence, DNS and certificate governance, and monitoring coverage. Use previously authorized rehearsal or alert-delivery evidence and record gaps where it is unavailable.
5. Record the control, owner, scope, evidence date, verification method, observed result, and limitations in the private assessment. Mark a control verified only for the behavior supported by evidence. Record unsupported or inaccessible conditions as unverified. For findings, record severity, business impact, remediation ownership, and the corresponding follow-up issue.

## Issue #106 evidence and acceptance

| Acceptance area | Review basis |
| --- | --- |
| AI authority boundaries and production approval authority | This document defines the policy. Effective permissions and deployment enforcement require private evidence. |
| Configuration inventory and independent verification of existing controls | Review the private assessment for coverage, dated evidence, verification methods, and conclusions. |
| Findings with evidence, severity, and remediation, explicit unknowns, and remediation issue mapping | Review the private risk register for completeness and traceability to the applicable Milestone 8 issues. |
| Confidentiality and documentation quality | Review the public diff for sensitive content and validate Markdown and whitespace before staging. |

The owner reports that the detailed assessment and risk register are retained privately. The public baseline does not independently validate those records or certify control effectiveness. Completion of the evidence-dependent criteria requires authorized review of the private records. Keep findings, supporting evidence, and operational details in those records.
