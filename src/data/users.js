const baseUsers = [
  {
    id: 'usr_01HX2K',
    name: 'Alex Morgan',
    initials: 'AM',
    email: 'alex.morgan@acme.com',
    role: 'Workspace administrator',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 24th, 2024',
    lastActive: '2 minutes ago',
    groups: [
      { name: 'Platform admins', type: 'Group', members: 6 },
      { name: 'Billing owners', type: 'Group', members: 3 },
    ],
    activity: [
      { when: 'Today, 09:14', what: 'Signed in from Dublin, IE' },
      {
        when: 'Yesterday, 17:02',
        what: 'Assigned role "Workspace administrator" to Casey Turner',
      },
      { when: 'Mar 21st, 2024', what: 'Created API key "ci-deploy"' },
    ],
  },
  {
    id: 'usr_02JQ8M',
    name: 'Ava Williams',
    initials: 'AW',
    email: 'ava.williams@acme.com',
    role: 'DevOps engineer',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 24th, 2024',
    lastActive: '1 hour ago',
    groups: [{ name: 'Infra on-call', type: 'Group', members: 9 }],
    activity: [
      { when: 'Today, 08:40', what: 'Signed in from London, UK' },
      { when: 'Mar 22nd, 2024', what: 'Rotated API key "terraform"' },
    ],
  },
  {
    id: 'usr_03LP7R',
    name: 'Benjamin Schultz',
    initials: 'BS',
    email: 'benjamin.schultz@acme.com',
    role: 'Workspace administrator',
    status: 'Invited',
    mfa: 'Not set up',
    created: 'Mar 24th, 2024',
    lastActive: 'Never',
    groups: [{ name: 'Platform admins', type: 'Group', members: 6 }],
    activity: [
      { when: 'Mar 24th, 2024', what: 'Invitation sent by Alex Morgan' },
    ],
  },
  {
    id: 'usr_04MN3T',
    name: 'Casey Turner',
    initials: 'CT',
    email: 'casey.turner@acme.com',
    role: 'Workspace administrator',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 24th, 2024',
    lastActive: '3 days ago',
    groups: [
      { name: 'Platform admins', type: 'Group', members: 6 },
      { name: 'Support', type: 'Group', members: 12 },
    ],
    activity: [{ when: 'Mar 25th, 2024', what: 'Signed in from Austin, US' }],
  },
  {
    id: 'usr_05PQ9V',
    name: 'Charlotte Nguyen',
    initials: 'CN',
    email: 'charlotte.nguyen@acme.com',
    role: 'Workspace administrator',
    status: 'Suspended',
    mfa: 'Enabled',
    created: 'Mar 24th, 2024',
    lastActive: '2 weeks ago',
    groups: [],
    activity: [
      { when: 'Mar 10th, 2024', what: 'Account suspended by Alex Morgan' },
      { when: 'Mar 9th, 2024', what: '5 failed sign-in attempts' },
    ],
  },

  {
    id: 'usr_06DOX',
    name: 'Daniel Okafor',
    initials: 'DO',
    email: 'daniel.okafor@acme.com',
    role: 'DevOps engineer',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 25th, 2024',
    lastActive: '4 hours ago',
    groups: [{ name: 'DevOps engineers', type: 'Group', members: 10 }],
    activity: [{ when: 'Mar 25th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_07ERX',
    name: 'Elena Rossi',
    initials: 'ER',
    email: 'elena.rossi@acme.com',
    role: 'Security analyst',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 25th, 2024',
    lastActive: 'Yesterday',
    groups: [{ name: 'Security analysts', type: 'Group', members: 11 }],
    activity: [{ when: 'Mar 25th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_08FKX',
    name: 'Farah Khan',
    initials: 'FK',
    email: 'farah.khan@acme.com',
    role: 'Workspace administrator',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 26th, 2024',
    lastActive: '3 hours ago',
    groups: [{ name: 'Workspace administrators', type: 'Group', members: 12 }],
    activity: [{ when: 'Mar 26th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_09GSX',
    name: 'Gabriel Silva',
    initials: 'GS',
    email: 'gabriel.silva@acme.com',
    role: 'Developer',
    status: 'Invited',
    mfa: 'Not set up',
    created: 'Mar 26th, 2024',
    lastActive: 'Never',
    groups: [{ name: 'Developers', type: 'Group', members: 13 }],
    activity: [{ when: 'Mar 26th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_10HLX',
    name: 'Hannah Lee',
    initials: 'HL',
    email: 'hannah.lee@acme.com',
    role: 'Developer',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 27th, 2024',
    lastActive: '20 minutes ago',
    groups: [{ name: 'Developers', type: 'Group', members: 14 }],
    activity: [{ when: 'Mar 27th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_11ICX',
    name: 'Isaac Cohen',
    initials: 'IC',
    email: 'isaac.cohen@acme.com',
    role: 'Billing owner',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 27th, 2024',
    lastActive: '5 days ago',
    groups: [{ name: 'Billing owners', type: 'Group', members: 15 }],
    activity: [{ when: 'Mar 27th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_12JPX',
    name: 'Jasmine Patel',
    initials: 'JP',
    email: 'jasmine.patel@acme.com',
    role: 'Security analyst',
    status: 'Suspended',
    mfa: 'Enabled',
    created: 'Mar 28th, 2024',
    lastActive: '3 weeks ago',
    groups: [{ name: 'Security analysts', type: 'Group', members: 16 }],
    activity: [{ when: 'Mar 28th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_13KTX',
    name: 'Kenji Tanaka',
    initials: 'KT',
    email: 'kenji.tanaka@acme.com',
    role: 'DevOps engineer',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 28th, 2024',
    lastActive: '1 day ago',
    groups: [{ name: 'DevOps engineers', type: 'Group', members: 17 }],
    activity: [{ when: 'Mar 28th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_14LWX',
    name: 'Liam Walsh',
    initials: 'LW',
    email: 'liam.walsh@acme.com',
    role: 'Developer',
    status: 'Active',
    mfa: 'Not set up',
    created: 'Mar 29th, 2024',
    lastActive: '6 hours ago',
    groups: [{ name: 'Developers', type: 'Group', members: 18 }],
    activity: [{ when: 'Mar 29th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_15MJX',
    name: 'Maya Johansson',
    initials: 'MJ',
    email: 'maya.johansson@acme.com',
    role: 'Workspace administrator',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Mar 29th, 2024',
    lastActive: 'Just now',
    groups: [{ name: 'Workspace administrators', type: 'Group', members: 19 }],
    activity: [{ when: 'Mar 29th, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_16NFX',
    name: 'Noah Fischer',
    initials: 'NF',
    email: 'noah.fischer@acme.com',
    role: 'Support agent',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Apr 1st, 2024',
    lastActive: '2 days ago',
    groups: [{ name: 'Support agents', type: 'Group', members: 20 }],
    activity: [{ when: 'Apr 1st, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_17OMX',
    name: 'Olivia Martin',
    initials: 'OM',
    email: 'olivia.martin@acme.com',
    role: 'Support agent',
    status: 'Invited',
    mfa: 'Not set up',
    created: 'Apr 1st, 2024',
    lastActive: 'Never',
    groups: [{ name: 'Support agents', type: 'Group', members: 21 }],
    activity: [{ when: 'Apr 1st, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_18PSX',
    name: 'Priya Sharma',
    initials: 'PS',
    email: 'priya.sharma@acme.com',
    role: 'Developer',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Apr 2nd, 2024',
    lastActive: '45 minutes ago',
    groups: [{ name: 'Developers', type: 'Group', members: 22 }],
    activity: [{ when: 'Apr 2nd, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_19RGX',
    name: 'Rafael Gomez',
    initials: 'RG',
    email: 'rafael.gomez@acme.com',
    role: 'Billing owner',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Apr 2nd, 2024',
    lastActive: '1 week ago',
    groups: [{ name: 'Billing owners', type: 'Group', members: 23 }],
    activity: [{ when: 'Apr 2nd, 2024', what: 'Invitation accepted' }],
  },
  {
    id: 'usr_20SDX',
    name: 'Sophie Dubois',
    initials: 'SD',
    email: 'sophie.dubois@acme.com',
    role: 'Security analyst',
    status: 'Active',
    mfa: 'Enabled',
    created: 'Apr 3rd, 2024',
    lastActive: '8 hours ago',
    groups: [{ name: 'Security analysts', type: 'Group', members: 24 }],
    activity: [{ when: 'Apr 3rd, 2024', what: 'Invitation accepted' }],
  },
];

// Enrich each record with the GreenLake user-detail fields (Details, Role
// assignments, User group membership, Organization workspace membership).
const hex = (seed, length) => {
  let h = 2166136261;
  let out = '';
  for (let i = 0; out.length < length; i += 1) {
    h = Math.imul(h ^ (seed.charCodeAt(i % seed.length) + i), 16777619) >>> 0;
    out += h.toString(16).padStart(8, '0');
  }
  return out.slice(0, length);
};

const GREENLAKE = 'GreenLake Platform';

export const users = baseUsers.map((u, i) => {
  const [firstName, ...rest] = u.name.split(' ');
  const id = hex(u.id, 24);
  const invited = u.status === 'Invited';
  const direct = [
    u.role,
    ...(u.role === 'Workspace administrator' ? ['Workspace observer'] : []),
  ].map((role) => ({
    role,
    service: GREENLAKE,
    scope: 'Entire workspace',
    source: 'Direct',
  }));
  const inherited = [
    {
      role: 'Intelligence registry user',
      service: GREENLAKE,
      scope: 'Copilot built-in read access',
      source: 'Baseline access',
    },
    ...u.groups.slice(0, 1).map((g) => ({
      role: 'Workspace member',
      service: GREENLAKE,
      scope: 'Entire workspace',
      source: g.name,
    })),
  ];
  return {
    ...u,
    firstName,
    lastName: rest.join(' '),
    userId: id,
    principalId: `user:${id}`,
    verified: invited ? 'No' : 'Yes',
    authorizationSource: 'Local',
    lifecycleSource: i % 5 === 0 ? 'SCIM' : 'Local',
    joinedOrganization: 'April 14, 2025',
    joinedWorkspace: invited ? '—' : u.created,
    lastLaunch: invited ? '—' : u.lastActive,
    lastSignIn: invited ? 'Never' : u.lastActive,
    roleAssignments: [...direct, ...inherited],
    groups: u.groups.map((g) => ({ ...g, lifecycleSource: 'Local' })),
    orgWorkspaces: i % 4 === 1 ? [{ name: 'Acme — EMEA', role: 'Member' }] : [],
  };
});

// Team members: people from the DemoComp Industries sample data workbook
// (Users sheet), so the example reads as a believable customer team rather
// than a copy of a product screen. Used by Examples › Team members.
const TEAM_DOMAIN = 'democomp.com';

// name | role | verified | joined | last launched
const TEAM_PEOPLE = [
  ['Alex Morgan', 'Admin', 'Yes', 'Mar 24th, 2024', 'June 22nd, 2025 2:00 AM'],
  ['Amelia Foster', 'Cloud architect', 'Yes', 'Oct 5th, 2023', 'April 5th, 2025 10:15 AM'],
  ['Ava Williams', 'DevOps engineer', 'No', 'Jan 15th, 2023', 'May 15th, 2025 9:30 AM'],
  ['Benjamin Schultz', 'Service operator', 'Unknown', 'Feb 8th, 2024', 'April 8th, 2025 4:15 PM'],
  ['Casey Turner', 'Workspace admin', 'Yes', 'Nov 3rd, 2022', 'March 3rd, 2025 11:45 AM'],
  ['Charlotte Nguyen', 'Read-only user', 'No', 'Apr 12th, 2023', 'February 12th, 2025 7:00 PM'],
  ['Chloe Robinson', 'Capacity planner', 'Unknown', 'Nov 9th, 2023', 'February 9th, 2025 2:50 PM'],
  ['Daniel Silva', 'Orders admin', 'Unknown', 'Jul 19th, 2024', 'January 19th, 2025 3:20 AM'],
  ['Emily Harris', 'Virtualization specialist', 'Yes', 'May 30th, 2023', 'July 30th, 2025 4:40 PM'],
  ['Emma Johansson', 'Billing admin', 'Yes', 'Sep 5th, 2023', 'December 5th, 2024 8:50 PM'],
  ['Ethan Brown', 'Platform engineer', 'No', 'Dec 28th, 2022', 'November 28th, 2024 1:10 PM'],
  ['Grace Thompson', 'Security administrator', 'No', 'Sep 7th, 2023', 'October 7th, 2025 6:30 AM'],
  ['Harry Lewis', 'Automation engineer', 'Yes', 'Feb 16th, 2024', 'April 16th, 2025 7:25 AM'],
  ['Henry Walker', 'Project manager', 'Unknown', 'May 17th, 2024', 'October 17th, 2025 6:40 AM'],
  ['Isabella Laurent', 'Compliance officer', 'Yes', 'Aug 9th, 2023', 'September 9th, 2024 10:25 PM'],
  ['James Mitchell', 'Infrastructure analyst', 'No', 'Dec 12th, 2024', 'May 12th, 2025 3:45 PM'],
  ['Jamie Patel', 'Data admin', 'No', 'Oct 22nd, 2024', 'August 22nd, 2025 5:55 PM'],
  ['Liam Oconnor', 'Security analyst', 'Unknown', 'Jun 14th, 2023', 'July 14th, 2025 12:30 PM'],
  ['Lucas Moreau', 'Developer', 'Yes', 'Feb 1st, 2024', 'June 1st, 2025 2:45 AM'],
  ['Maria Gomez', 'Auditor', 'No', 'Mar 30th, 2023', 'May 30th, 2025 9:00 AM'],
  ['Mason Clark', 'Site reliability engineer', 'Unknown', 'Jan 7th, 2024', 'April 7th, 2025 4:35 PM'],
  ['Mia Davis', 'Support specialist', 'Yes', 'Apr 25th, 2023', 'March 25th, 2025 11:20 AM'],
  ['Noah Becker', 'Private cloud admin', 'No', 'Jul 11th, 2024', 'February 11th, 2025 7:50 PM'],
  ['Oliver White', 'Database admin', 'Unknown', 'Jan 22nd, 2024', 'March 22nd, 2025 11:05 PM'],
  ['Olivia Martin', 'Data engineer', 'Unknown', 'Sep 18th, 2023', 'January 18th, 2025 3:05 AM'],
  ['Riley Chen', 'Network viewer', 'Yes', 'Nov 29th, 2024', 'December 29th, 2024 8:40 PM'],
  ['Sofia Rossi', 'Edge technician', 'No', 'Aug 2nd, 2023', 'November 2nd, 2025 1:15 PM'],
  ['Sophie Anderson', 'Storage administrator', 'Unknown', 'Mar 18th, 2023', 'June 18th, 2025 8:20 AM'],
  ['Thomas Jackson', 'Backup operator', 'No', 'Aug 14th, 2024', 'November 14th, 2025 9:15 AM'],
  ['William Taylor', 'Network engineer', 'Yes', 'Jul 25th, 2024', 'August 25th, 2025 1:55 PM'],
];

// Verified (Yes / No / Unknown) drives the member status shown in the list.
const STATUS_BY_VERIFIED = { Yes: 'Active', No: 'Invited', Unknown: 'Deactivated' };

// Job titles fall into 3 access families that decide permissions and teams.
const ADMIN_ROLES = /admin|administrator|officer|architect|manager/i;
const VIEW_ROLES = /viewer|read-only|auditor|analyst|planner|specialist/i;
const familyOf = (role) =>
  ADMIN_ROLES.test(role) ? 'admin' : VIEW_ROLES.test(role) ? 'view' : 'operate';

// Permission sets per family (roles from the User Roles sheet).
const PERMISSIONS = {
  admin: [
    ['Workspace Administrator', 'Manage'],
    ['Orders Administrator', 'Manage'],
    ['Backup and Recovery Administrator', 'Manage'],
    ['Observer', 'View'],
  ],
  operate: [
    ['Workspace Operator', 'Edit'],
    ['Backup and Recovery Operator', 'Run'],
    ['Observer', 'View'],
  ],
  view: [
    ['Workspace Observer', 'View'],
    ['Read Only', 'View'],
  ],
};

const TEAMS = {
  admin: ['Platform Engineering', 'Global Ops'],
  operate: ['Global Ops', 'Edge West'],
  view: ['FinOps US'],
};

const TEAM_SIZES = {
  'Platform Engineering': 9,
  'Global Ops': 14,
  'Edge West': 6,
  'FinOps US': 5,
};

// Workspaces from the Resources sheet; scope policies from the Policies sheet.
const WORKSPACES = [
  ['Democomp-Global-Ops', 'Prod'],
  ['Democomp-FinOps-US', 'Dev'],
  ['Democomp-Retail-EU', 'Test'],
  ['Democomp-Edge-West', 'Analytics'],
  ['Democomp-Platform-Engineering', 'Prod'],
];

const WORKSPACE_ROLE = {
  admin: 'Workspace Administrator',
  operate: 'Workspace Operator',
  view: 'Workspace Observer',
};

const INVITERS = ['Alex Morgan', 'Casey Turner'];

export const teamMembers = TEAM_PEOPLE.map(
  ([name, role, verified, joined, lastLaunched], i) => {
    const [firstName, ...rest] = name.split(' ');
    const username = name.toLowerCase().replace(' ', '.');
    const status = STATUS_BY_VERIFIED[verified];
    const family = familyOf(role);
    const invited = status === 'Invited';
    const workspaceCount = invited ? 0 : family === 'view' ? 1 : 1 + (i % 3);
    return {
      id: `mbr_${(0x7f3a + i * 0x2b1).toString(16)}`,
      name,
      firstName,
      lastName: rest.join(' '),
      initials: name
        .split(' ')
        .map((p) => p[0])
        .join(''),
      username,
      email: `${username}@${TEAM_DOMAIN}`,
      role,
      status,
      verified,
      authorizationSource: 'Local',
      mfa: family === 'admin' || i % 3 === 0 ? 'Enabled' : 'Not set up',
      created: joined,
      lastActive: invited ? 'Never' : lastLaunched,
      invitedBy: i === 0 ? 'Self (created the workspace)' : INVITERS[i % 2],
      memberSince: invited ? 'Invite pending' : joined,
      permissions: invited
        ? []
        : PERMISSIONS[family].map(([area, level]) => ({ area, level })),
      teams: invited
        ? []
        : TEAMS[family].map((t) => ({ name: t, members: TEAM_SIZES[t] })),
      workspaces: Array.from({ length: workspaceCount }, (_, k) => {
        const [title, scope] = WORKSPACES[(i + k) % WORKSPACES.length];
        return { name: title, scope, role: WORKSPACE_ROLE[family] };
      }),
      // Fields the shared list row and search expect
      groups: [],
      activity: [],
    };
  },
);
