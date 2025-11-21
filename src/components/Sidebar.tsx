import React from 'react';
import { Link } from 'react-router-dom';

interface NavItem {
  title: string;
  path: string;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  {
    title: 'Course Overview',
    path: '/overview',
    children: [
      { title: 'Overview', path: '/overview' },
      { title: 'Introduction', path: '/introduction' },
      { title: 'The Use Case', path: '/use-case' },
    ],
  },
  {
    title: 'Setting up your Project and Folder',
    path: '/create-project',
    children: [
      { title: 'Create a Phoenix Learning Project', path: '/create-project' },
      { title: 'Create a Course-Specific Training Folder', path: '/create-folder' },
    ],
  },
  {
    title: 'Data Connection: Relational Database',
    path: '/data-connection-intro',
    children: [
      { title: 'Introduction', path: '/data-connection-intro' },
      { title: 'Open the Data Connection Application', path: '/open-data-connection' },
      { title: 'Configure Data Connection Details', path: '/configure-data-connection-details' },
      { title: 'Configure a Data Sync', path: '/configure-data-sync' },
    ],
  },
  {
    title: 'Transforming the Data',
    path: '/transforming-intro',
    children: [
      { title: 'Introduction', path: '/transforming-intro' },
      { title: 'Create a new Pipeline and add data', path: '/create-pipeline' },
      { title: 'Transforming Delivery Table', path: '/clean-office-goods' },
      { title: 'Transforming Order Table', path: '/clean-bureau' },
      { title: 'Conclusion', path: '/transforming-conclusion' },
    ],
  },
  {
    title: 'Creating the Ontology',
    path: '/create-ontology-intro',
    children: [
      { title: 'Introduction', path: '/create-ontology-intro' },
      { title: 'Create your Ontology', path: '/create-your-object' },
      { title: 'Conclusion', path: '/create-ontology-conclusion' },
    ],
  },
  {
    title: 'Configuring Actions',
    path: '/configuring-actions-intro',
    children: [
      { title: 'Introduction', path: '/configuring-actions-intro' },
      { title: 'Creating function backed action type', path: '/enabling-edits' },
      { title: 'Registering Action Types in Ontology Management', path: '/create-assign-order-action' },
      { title: 'Finish configuring the Action', path: '/finish-configuring-action' },
      { title: 'Conclusion', path: '/configuring-actions-conclusion' },
    ],
  },
  {
    title: 'Automate',
    path: '/automate-intro',
    children: [
      { title: 'Introduction', path: '/automate-intro' },
      { title: 'Accessing the Automate Application', path: '/accessing-automate' },
      { title: 'Step 1: Configure Condition', path: '/create-automation-condition' },
      { title: 'Step 2: Configure Effect', path: '/create-automation-effect' },
      { title: 'Step 3: Review & Create', path: '/create-automation-review' },
      { title: 'Managing and Monitoring', path: '/managing-automations' },
      { title: 'Conclusion', path: '/automate-conclusion' },
    ],
  },
  {
    title: 'AIP Logic',
    path: '/aip-intro',
    children: [
      { title: 'Introduction', path: '/aip-intro' },
      { title: 'Accessing AIP Logic', path: '/accessing-aip' },
      { title: 'Building Your First Workflow', path: '/building-workflow-aip' },
      { title: 'Tools and Structured Output', path: '/aip-tools-output' },
    ],
  },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 overflow-y-auto sticky top-16 h-[calc(100vh-4rem)]">
      <nav className="p-4 space-y-1">
        {navItems.map((item) => (
          <div key={item.path}>
            <div className="block px-3 py-2 rounded-md text-sm font-medium text-gray-900">
              {item.title}
            </div>
            {item.children && (
              <div className="ml-4 mt-1 space-y-1">
                {item.children.map((child) => (
                  <Link
                    key={child.path}
                    to={child.path}
                    className="block px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    {child.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};
