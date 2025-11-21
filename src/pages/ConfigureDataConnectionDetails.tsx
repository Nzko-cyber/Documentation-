import React from 'react';

export const ConfigureDataConnectionDetails: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Configure Data Connection Details</h2>
      <p>
        Configure the connection details, certificates, and output folder for your database connection.
      </p>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> You can see 6 Steps in the sidebar. Click the <strong>Next</strong> button and stop at Step 3.
      </p>
      <div className="my-6">
        <img src="../../assets/7.png" alt="Data Connection Steps Overview" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
       <p className="mb-4">Select your Connection type</p>
            <img src='../../assets/s2.png'></img>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Name Your Connection</h3>
      <p className="mb-4">Give a name to your connection.</p>
      <div className="my-6">
        <img src="../../assets/a2.png" alt="Name Your Connection" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Choose Project and Folder</h3>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Choose your project and folder for saving the connection</li>
        <li>Click the <strong>Choose Project</strong> button</li>
      </ol>
      <div className="my-6">
        <img src="../../assets/9.png" alt="Choose Project Button" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <ol className="list-decimal list-inside space-y-2 mb-4" start={3}>
        <li>Select <strong>All Projects</strong></li>
      </ol>
      <div className="my-6">
        <img src="../../assets/10.png" alt="Select All Projects" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <ol className="list-decimal list-inside space-y-2 mb-4" start={4}>
        <li>Select the project created at the beginning (in our case this is <strong>E-commerce</strong>)</li>
        <li>Click <strong>Save</strong></li>
      </ol>
      <div className="my-6">
        <img src="../../assets/11.png" alt="Select Project and Save" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Configure Connection Settings</h3>
      <p className="mb-4">Enter your credentials:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>DSN</strong></li>
        <li><strong>UserName</strong></li>
        <li><strong>Source</strong></li>
        <li><strong>Password</strong></li>
        <li><strong>Database</strong></li>
      </ul>
      <div className="my-6">
        <img src="../../assets/a1.png" alt="Select Project and Save" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">After configuration you also can see preview of dataset</p>
      <div className="my-6">
        <img src="../../assets/aa.png" alt="Select Project and Save" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>


      <p className="mb-4">Click <strong>Save and Next</strong>.</p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 4: Set Up an Output Folder</h3>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>On the Output folder screen, select <strong>Generate a default output folder</strong></li>
      </ol>
      <div className="my-6">
        <img src="../../assets/ou.png" alt="Output Folder Configuration" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
           <ol className="list-decimal list-inside space-y-2 mb-4" start={2}>
        <li>Click <strong>Continue</strong></li>
      </ol>

      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4 italic">
        <strong>Note:</strong> You can change the default output folder for the Source after it is live. In this case, we will leave the setting as defaulted.
      </p>

 

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 5: Explore Connection</h3>
      <p className="mb-4">
        After completing the configuration, you can explore your connection to verify that it's working properly.
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Click the <strong>Explore</strong> button to view the connection summary and available datasets</li>
      </ol>
      <div className="my-6">
        <img src="../../assets/summary.png" alt="Connection Summary" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

  
      
    </div>
  );
};
