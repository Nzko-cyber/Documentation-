import React from 'react';

export const ConfigureDataSync: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Configure a Data Sync</h2>
      <p className="mb-4">
        Set up data synchronization to automatically import and update data from your relational database into Phoenix.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Explore Source Data</h3>
      <p className="mb-4">
        You will be directed to the Source Explorer (Explore source) view. Here you can view the datasets within the source that you have access to.
      </p>
      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4 italic">
        <strong>Note:</strong> It may take up to a few minutes for the source content to load on the initial connection.
      </p>
      <div className="my-6">
        <img src="../../assets/e1.png" alt="Source Explorer View" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Select Dataset for Sync</h3>
      <p className="mb-4">
        Locate and click on the <strong>plants</strong> table to preview its contents. You can schedule the data for a Phoenix sync by:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Clicking the <strong>+</strong> sign next to the table name, or</li>
        <li>Clicking <strong>Add dataset to sync</strong> button</li>
      </ul>
      <div className="my-6">
        <img src="../../assets/e2.png" alt="Select Dataset for Sync" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Create Sync</h3>
      <p className="mb-4">
        Click on <strong>Create sync for 1 dataset</strong>. This action will finalize the data sync setup and trigger the initial import operation.
      </p>
      <div className="my-6">
        <img src="../../assets/e3.png" alt="Create Sync Button" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 4: Monitor Build Progress</h3>
      <p className="mb-4">
        Once the sync is created,you automatically will redirect to sync configuration page where you can set your sync.
      </p>
      <div className="my-6">
        <img src="../../assets/dd1.png" alt="Open Build Details" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 5: Configure Sync Schedule</h3>
      <p className="mb-4">
        You can choose between two trigger types for your data sync:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Manual:</strong> Trigger the sync manually whenever needed</li>
        <li><strong>Scheduled:</strong> Set up automatic syncs at specified intervals</li>
      </ul>
      <div className="my-6">
        <img src="../../assets/dd2.png" alt="Configure Sync Schedule" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Click the <strong>Save</strong> button to confirm your sync configuration.</p>
      <div className="my-6">
        <img src="../../assets/ddr3.png" alt="Save Sync Configuration" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> In the Data Connection tab, if you need to return to the source, click on the left arrow at the top left side of the screen.
      </p>
    </div>
  );
};
