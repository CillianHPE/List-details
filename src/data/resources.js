// Monitored resources: the DemoComp Industries resources from the sample
// data workbook (Resources sheet), spanning several services, workspaces and
// scopes. Each record carries alert counts, a system overview, discovered
// traits and optional custom attributes so the detail can show a mix of
// figures, tags, lists and pairs. Availability is the only invention.

const alerts = (critical, warning, ok, info, observed) => ({
  critical,
  warning,
  ok,
  info,
  observed,
});

// name | service | type | workspace | scope | location | availability
const base = [
  ['Compute-Resource-001', 'Compute Ops Management', 'Compute cluster', 'Democomp-Global-Ops', 'Prod', 'Dublin, Ireland', 'Healthy'],
  ['Compute-Resource-002', 'Compute Ops Management', 'Node group', 'Democomp-FinOps-US', 'Dev', 'New York, United States', 'Healthy'],
  ['Compute-Resource-003', 'Compute Ops Management', 'Server group', 'Democomp-Retail-EU', 'Test', 'Frankfurt, Germany', 'Down'],
  ['Compute-Resource-004', 'Compute Ops Management', 'Compute cluster', 'Democomp-Edge-West', 'Analytics', 'San Jose, United States', 'Healthy'],
  ['Compute-Resource-005', 'Compute Ops Management', 'Node group', 'Democomp-Platform-Engineering', 'Prod', 'Tokyo, Japan', 'Healthy'],
  ['Compute-Resource-006', 'Compute Ops Management', 'Server group', 'Democomp-Global-Ops', 'Compliance', 'Singapore, Singapore', 'Unknown'],
  ['Aruba-Resource-011', 'Aruba Central', 'Device group', 'Democomp-Global-Ops', 'Prod', 'London, United Kingdom', 'Healthy'],
  ['Aruba-Resource-012', 'Aruba Central', 'Wireless network', 'Democomp-FinOps-US', 'Dev', 'Chicago, United States', 'Healthy'],
  ['Aruba-Resource-013', 'Aruba Central', 'Switch group', 'Democomp-Retail-EU', 'Test', 'Paris, France', 'Unknown'],
  ['Aruba-Resource-014', 'Aruba Central', 'Gateway cluster', 'Democomp-Edge-West', 'Prod', 'Sydney, Australia', 'Healthy'],
  ['Aruba-Resource-015', 'Aruba Central', 'Access point group', 'Democomp-Platform-Engineering', 'Prod', 'Mumbai, India', 'Healthy'],
  ['PCE-Resource-021', 'Private Cloud Enterprise', 'Namespace', 'Democomp-Edge-West', 'Analytics', 'Dublin, Ireland', 'Healthy'],
  ['PCE-Resource-022', 'Private Cloud Enterprise', 'Virtual machine pool', 'Democomp-Global-Ops', 'Prod', 'Frankfurt, Germany', 'Down'],
  ['PCE-Resource-023', 'Private Cloud Enterprise', 'Container cluster', 'Democomp-FinOps-US', 'Dev', 'Fort Collins, United States', 'Healthy'],
  ['PCE-Resource-024', 'Private Cloud Enterprise', 'Storage tier', 'Democomp-Retail-EU', 'Test', 'Amsterdam, Netherlands', 'Unknown'],
  ['PCE-Resource-025', 'Private Cloud Enterprise', 'Namespace', 'Democomp-Platform-Engineering', 'Compliance', 'Zurich, Switzerland', 'Healthy'],
  ['Block-Resource-031', 'Block Storage', 'Volume', 'Democomp-FinOps-US', 'Dev', 'Dallas, United States', 'Healthy'],
  ['Block-Resource-032', 'Block Storage', 'Volume group', 'Democomp-Global-Ops', 'Prod', 'Dublin, Ireland', 'Healthy'],
  ['Block-Resource-033', 'Block Storage', 'Snapshot collection', 'Democomp-Retail-EU', 'Prod', 'Stockholm, Sweden', 'Unknown'],
  ['Block-Resource-034', 'Block Storage', 'Replication pair', 'Democomp-Edge-West', 'DR', 'São Paulo, Brazil', 'Healthy'],
  ['Backup-Resource-041', 'Backup and Recovery', 'Protection policy', 'Democomp-Global-Ops', 'Prod', 'Dublin, Ireland', 'Healthy'],
  ['Backup-Resource-042', 'Backup and Recovery', 'Recovery point', 'Democomp-FinOps-US', 'Compliance', 'Toronto, Canada', 'Healthy'],
  ['Backup-Resource-043', 'Backup and Recovery', 'Backup vault', 'Democomp-Retail-EU', 'Prod', 'Johannesburg, South Africa', 'Unknown'],
  ['DSCC-Resource-051', 'Data Services Cloud Console', 'Storage array', 'Democomp-Global-Ops', 'Prod', 'Singapore, Singapore', 'Healthy'],
  ['DSCC-Resource-052', 'Data Services Cloud Console', 'Fleet instance', 'Democomp-Platform-Engineering', 'Analytics', 'Dubai, United Arab Emirates', 'Healthy'],
  ['DSCC-Resource-053', 'Data Services Cloud Console', 'Storage system', 'Democomp-Edge-West', 'Prod', 'Tokyo, Japan', 'Healthy'],
  ['PCAI-Resource-061', 'Private Cloud AI', 'AI workload cluster', 'Democomp-Platform-Engineering', 'Analytics', 'Fort Collins, United States', 'Unknown'],
  ['PCAI-Resource-062', 'Private Cloud AI', 'ML training pool', 'Democomp-Global-Ops', 'Dev', 'Munich, Germany', 'Healthy'],
  ['DR-Resource-071', 'Disaster Recovery', 'Recovery group', 'Democomp-Global-Ops', 'DR', 'Atlanta, United States', 'Healthy'],
  ['DR-Resource-072', 'Disaster Recovery', 'Failover plan', 'Democomp-FinOps-US', 'DR', 'Cairo, Egypt', 'Unknown'],
];

const OWNERS = {
  'Democomp-Global-Ops': 'Global Ops',
  'Democomp-FinOps-US': 'FinOps US',
  'Democomp-Retail-EU': 'Retail EU',
  'Democomp-Edge-West': 'Edge West',
  'Democomp-Platform-Engineering': 'Platform Engineering',
};

export const resources = base.map(
  ([name, service, type, workspace, scope, location, availability], i) => ({
    id: name,
    name,
    service,
    type,
    workspace,
    scope,
    location,
    availability,
    alerts:
      availability === 'Down'
        ? alerts(3, 2, 0, 1, 1)
        : availability === 'Healthy'
          ? alerts(i === 0 ? 4 : 0, i % 3 === 0 ? 2 : 0, i % 2, 4 - (i % 3), 2)
          : alerts(0, 1, 0, 0, i % 2),
    tickets: availability === 'Down' ? 2 : i % 4 === 0 ? 1 : 0,
    notes: i % 3 === 0 ? 2 : 0,
    overview: {
      service,
      type,
      workspace,
      scope,
      location,
      resourceId: `res-${(0x3a2f10 + i * 0x1f3).toString(16)}`,
    },
    traits: [
      type,
      scope,
      availability === 'Healthy' ? 'Agent connected' : 'Agent offline',
    ],
    // Custom attributes are set by the tenant; several resources have none yet
    attributes:
      i % 3 === 0
        ? [
            ['Environment', scope === 'Prod' ? 'Production' : 'Non-production'],
            ['Cost centre', `CC-${4100 + (i % 7)}`],
            ['Owner', OWNERS[workspace]],
          ]
        : [],
  }),
);

// Related resources: the other members of the same workspace
export const relatedResources = (resource) =>
  resources.filter(
    (r) => r.workspace === resource.workspace && r.id !== resource.id,
  );

export const AVAILABILITIES = ['Healthy', 'Down', 'Unknown'];

export const countBy = (items, key) =>
  items.reduce((acc, item) => {
    acc[item[key]] = (acc[item[key]] ?? 0) + 1;
    return acc;
  }, {});
