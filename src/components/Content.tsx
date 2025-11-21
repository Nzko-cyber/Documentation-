import React from 'react';

export const Content: React.FC = () => {
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="prose-custom">
          <h1 id="course-overview">Speedrun: Your First End-to-End Workflow</h1>

          <p className="text-xl text-gray-600 mb-8">
            Learn how to build your first end-to-end workflow in Phoenix, from data ingestion to creating an operational application.
          </p>

          {/* Course Overview Section */}
          <section id="overview" className="mb-12">
            <h2>Course Overview</h2>
            <p>
              This course will guide you through the complete process of building an end-to-end workflow in Phoenix.
              You'll learn how to ingest data, transform it, create an ontology, and build a fully operational workshop application.
            </p>
          </section>

          <section id="introduction" className="mb-12">
            <h2>Introduction</h2>
            <p>
              Welcome to the Speedrun course! This interactive tutorial will guide you through building your first
              end-to-end workflow in Phoenix.
            </p>
            <p>
              By the end of this course, you will have hands-on experience with data ingestion, transformation,
              ontology creation, and building operational applications in Phoenix.
            </p>
          </section>

          <section id="permissions-help" className="mb-12">
            <h2>Permissions & Help</h2>
            <p>
              Before you begin, ensure you have the necessary permissions to create projects and resources in Phoenix.
              If you encounter any permission issues, contact your platform support team.
            </p>
          </section>

          <section id="use-case" className="mb-12">
            <h2>The Use Case</h2>
            <p>
              Throughout this course, you'll work with a realistic use case that demonstrates common Phoenix workflows and patterns.
            </p>
          </section>

          {/* Setting up your Project and Folder */}
          <section id="setup" className="mb-12">
            <h2>Setting up your Project and Folder</h2>
          </section>

          <section id="setup-intro" className="mb-12">
            <h3>Introduction</h3>
            <p>
              All of the resources you create in Phoenix need to live inside a Project. For production use cases, these resources likely need to be shared across your organization and it is recommended you create a Project for each stage of the workflow, as noted in our <a href="#" className="text-primary-600 hover:underline">online documentation</a>.
            </p>
            <p>
              During this learning course, you will be creating resources that will be specific to your learning experience. Depending on how your environment is set up, you will want to use a naming convention to easily distinguish your resources from those of other users. We will use the convention <code>&lt;username&gt;</code> throughout this course to represent your user login id. Wherever you see <code>&lt;username&gt;</code> please replace with your own user login id.
            </p>
            <p>
              We advise using a single Phoenix Project to store all your training materials for all courses on this site. You should then create a dedicated Folder within your training Project for each learning course. If your organization prefers a different Project set-up convention, you may need to adapt some instructions. Contact your platform support team for more details.
            </p>
          </section>

          <section id="create-project" className="mb-12">
            <h3>Create a Phoenix Learning Project</h3>

            <h4 className="text-lg font-semibold mt-6 mb-3">Step 1: Create a Project</h4>
            <ol className="list-decimal list-inside space-y-2 mb-4">
              <li>Click on <strong>Files</strong> in the left sidebar</li>
              <li>Click on <strong>Projects</strong> in the top bar</li>
              <li>Click on <strong>+ New Project</strong> in the top right</li>
            </ol>

            <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4 italic">
              <strong>Note:</strong> If you do not have permissions to create a project, please select a project you feel comfortable using and continue with the next instructions to create a folder. Do not use "Your files" nor your home folder as certain tools cannot be accessed from your home folder.
            </p>

            <div className="my-6">
              <img src="/2.png" alt="Create a Phoenix Project" className="border border-gray-300 rounded-lg shadow-sm w-full" />
            </div>

            <ol className="list-decimal list-inside space-y-2 mb-4" start={4}>
              <li>Select your organization's space from the dropdown</li>
              <li>Select the Default Template</li>
              <li>Give your project a name, such as: <code>Learning (&lt;username&gt;)</code></li>
              <li>Give your project a description that would help another user understand what the project contains and is used for</li>
              <li>If visible, do not select a Portfolio, as this is optional</li>
            </ol>
          </section>

          <section id="create-folder" className="mb-12">
            <h3>Create a Course-Specific Training Folder</h3>
            <p>
              Now that you have your Learning Project, create a dedicated folder for this course to keep your materials organized.
            </p>
          </section>

          {/* Ingestion Section */}
          <section id="ingestion" className="mb-12">
            <h2>Ingestion: Getting Data Into Phoenix</h2>
          </section>

          <section id="ingestion-intro" className="mb-12">
            <h3>Introduction</h3>
            <p>
              Data ingestion is the first step in any Phoenix workflow. You'll learn how to bring data into Phoenix using
              various methods.
            </p>
          </section>

          <section id="manual-upload" className="mb-12">
            <h3>Manual Upload</h3>
            <p>
              The simplest way to get started is by manually uploading data files to Phoenix. This method is ideal for
              small datasets and initial testing.
            </p>
          </section>

          <section id="marketplace-datasets" className="mb-12">
            <h3>[Optional] Deploy Datasets via Marketplace</h3>
            <p>
              For more advanced use cases, you can deploy datasets from the Phoenix Marketplace, which provides pre-configured
              data sources and integrations.
            </p>
          </section>

          <section id="ingestion-conclusion" className="mb-12">
            <h3>Conclusion</h3>
            <p>
              You've now learned the basics of data ingestion in Phoenix. In the next section, you'll learn how to transform
              this data.
            </p>
          </section>

          {/* Transforming the Data */}
          <section id="transforming" className="mb-12">
            <h2>Transforming the Data</h2>
          </section>

          <section id="transforming-intro" className="mb-12">
            <h3>Introduction</h3>
            <p>
              Data transformation is where you clean, enrich, and prepare your data for analysis and application building.
            </p>
          </section>

          <section id="create-pipeline" className="mb-12">
            <h3>Create a new Pipeline and add data</h3>
            <p>
              Pipelines in Phoenix allow you to build reusable data transformation workflows using a visual interface.
            </p>
          </section>

          <section id="clean-bureau-sas" className="mb-12">
            <h3>Clean Bureau SAS</h3>
            <p>
              Learn how to clean and standardize data from the Bureau SAS dataset.
            </p>
          </section>

          <section id="clean-office-goods" className="mb-12">
            <h3>Clean Office Goods Corp</h3>
            <p>
              Apply similar cleaning techniques to the Office Goods Corp dataset.
            </p>
          </section>

          <section id="join-office-goods" className="mb-12">
            <h3>Join Clean Office Goods with Customer List</h3>
            <p>
              Combine the cleaned Office Goods data with your customer list to enrich the dataset.
            </p>
          </section>

          <section id="join-bureau" className="mb-12">
            <h3>Join Clean Bureau with Customer List</h3>
            <p>
              Similarly, join the Bureau dataset with customer information.
            </p>
          </section>

          <section id="union-datasets" className="mb-12">
            <h3>Union Datasets</h3>
            <p>
              Combine multiple datasets into a single unified dataset for comprehensive analysis.
            </p>
          </section>

          <section id="set-output" className="mb-12">
            <h3>Set a Dataset Output</h3>
            <p>
              Configure your pipeline to save the transformed data as a new dataset.
            </p>
          </section>

          <section id="finalize-pipeline" className="mb-12">
            <h3>Finalize and Run Pipeline</h3>
            <p>
              Complete your pipeline configuration and execute it to generate your transformed datasets.
            </p>
          </section>

          <section id="transforming-conclusion" className="mb-12">
            <h3>Conclusion</h3>
            <p>
              You've successfully transformed your data! Next, you'll learn how to create an ontology to represent this data
              in a business-friendly way.
            </p>
          </section>

          {/* Creating the Ontology */}
          <section id="ontology" className="mb-12">
            <h2>Creating the Ontology</h2>
          </section>

          <section id="ontology-intro" className="mb-12">
            <h3>Introduction</h3>
            <p>
              The Ontology is Phoenix's way of representing your data as business objects that users can easily understand
              and interact with.
            </p>
          </section>

          <section id="create-object" className="mb-12">
            <h3>Create your ontology</h3>
            <p>
              Learn how to define object types that represent the entities in your data, such as customers, orders, or products.
            </p>
          </section>

          <section id="ontology-conclusion" className="mb-12">
            <h3>Conclusion</h3>
            <p>
              With your ontology created, you're ready to build applications that work with your data as intuitive business objects.
            </p>
          </section>

          {/* Building the Workshop Application */}
          <section id="workshop-app" className="mb-12">
            <h2>Building the Workshop Application</h2>
          </section>

          <section id="workshop-intro" className="mb-12">
            <h3>Introduction</h3>
            <p>
              Workshop is Phoenix's application builder that lets you create custom applications without writing code.
            </p>
          </section>

          <section id="create-module" className="mb-12">
            <h3>Create the Workshop Module</h3>
            <p>
              Start building your application by creating a new Workshop module.
            </p>
          </section>

          <section id="add-title" className="mb-12">
            <h3>Add Workshop Title</h3>
            <p>
              Give your application a descriptive title that users will see when they access it.
            </p>
          </section>

          <section id="create-table" className="mb-12">
            <h3>Create an Object Table</h3>
            <p>
              Display your ontology objects in a table format for easy browsing and interaction.
            </p>
          </section>

          <section id="create-filter" className="mb-12">
            <h3>Create Filter</h3>
            <p>
              Add filtering capabilities so users can narrow down the data they're viewing.
            </p>
          </section>

          <section id="add-details" className="mb-12">
            <h3>Add Object Details</h3>
            <p>
              Configure detailed views for individual objects so users can see all relevant information.
            </p>
          </section>

          <section id="rename-table" className="mb-12">
            <h3>Rename the Object Table</h3>
            <p>
              Customize the table name to make it more meaningful for your users.
            </p>
          </section>

          <section id="configure-sections" className="mb-12">
            <h3>Configure Sections</h3>
            <p>
              Organize your application into logical sections for better user experience.
            </p>
          </section>

          <section id="create-pie-chart" className="mb-12">
            <h3>Create Pie Chart</h3>
            <p>
              Add visual analytics to your application with pie charts that summarize your data.
            </p>
          </section>

          <section id="create-bar-chart" className="mb-12">
            <h3>Create Bar Chart</h3>
            <p>
              Add bar charts for comparing values across different categories.
            </p>
          </section>

          <section id="move-charts" className="mb-12">
            <h3>Move Charts to the Top</h3>
            <p>
              Rearrange your application layout to put the most important visualizations front and center.
            </p>
          </section>

          <section id="configure-table" className="mb-12">
            <h3>Configure Object Table</h3>
            <p>
              Fine-tune your table settings to show the right columns and enable the right interactions.
            </p>
          </section>

          <section id="save-view-module" className="mb-12">
            <h3>Saving and Viewing your Workshop Module</h3>
            <p>
              Save your work and preview how your application looks to end users.
            </p>
          </section>

          <section id="workshop-conclusion" className="mb-12">
            <h3>Conclusion</h3>
            <p>
              You've built a complete Workshop application! Next, you'll add Actions to make it truly operational.
            </p>
          </section>

          {/* Configuring Actions */}
          <section id="actions" className="mb-12">
            <h2>Configuring Actions</h2>
          </section>

          <section id="actions-intro" className="mb-12">
            <h3>Introduction</h3>
            <p>
              Actions allow users to modify data and trigger workflows directly from your Workshop application.
            </p>
          </section>

          <section id="enable-edits" className="mb-12">
            <h3>Enabling edits to your object</h3>
            <p>
              Configure your ontology objects to allow users to make edits through Actions.
            </p>
          </section>

          <section id="assign-order" className="mb-12">
            <h3>Create the "Assign Order" Action</h3>
            <p>
              Build a custom Action that allows users to assign orders to team members.
            </p>
          </section>

          <section id="finish-action" className="mb-12">
            <h3>Finish configuring the Action</h3>
            <p>
              Complete the Action configuration by setting parameters, validations, and effects.
            </p>
          </section>

          <section id="actions-conclusion" className="mb-12">
            <h3>Conclusion</h3>
            <p>
              Your application now has Actions! Let's make it fully operational.
            </p>
          </section>

          {/* Making your Workshop Application Operational */}
          <section id="operational" className="mb-12">
            <h2>Making your Workshop Application Operational</h2>
          </section>

          <section id="operational-intro" className="mb-12">
            <h3>Introduction</h3>
            <p>
              In this final section, you'll deploy your application and make it available to users.
            </p>
          </section>

          <section id="open-module" className="mb-12">
            <h3>Open your Workshop Module</h3>
            <p>
              Access your Workshop module to add the finishing touches.
            </p>
          </section>

          <section id="add-actions" className="mb-12">
            <h3>Add Actions to your Workshop</h3>
            <p>
              Integrate the Actions you created into your Workshop interface so users can access them.
            </p>
          </section>

          <section id="test-app" className="mb-12">
            <h3>Test Your New Application</h3>
            <p>
              Test all the functionality to ensure everything works as expected before sharing with users.
            </p>
          </section>

          {/* Wrapping Up */}
          <section id="wrapping-up" className="mb-12">
            <h2>Wrapping Up</h2>
          </section>

          <section id="final-conclusion" className="mb-12">
            <h3>Conclusion</h3>
            <p>
              Congratulations! You've completed your first end-to-end workflow in Phoenix. You've learned how to:
            </p>
            <ul>
              <li>Set up projects and organize your work</li>
              <li>Ingest data into Phoenix</li>
              <li>Transform and clean data using pipelines</li>
              <li>Create an ontology to represent your data</li>
              <li>Build a Workshop application with visualizations</li>
              <li>Add Actions to make your application operational</li>
              <li>Deploy and test your application</li>
            </ul>
          </section>

          <section id="additional-learning" className="mb-12">
            <h3>Additional Learning Material</h3>
            <p>
              Continue your Phoenix journey with these additional resources and advanced courses.
            </p>
          </section>

          <section id="badge" className="mb-12">
            <h3>[Optional] Earn Your Phoenix & AIP Builder Foundations Badge</h3>
            <p>
              Complete the assessment to earn your official certification badge.
            </p>
          </section>

          <section id="feedback" className="mb-12">
            <h3>[Optional] Course Feedback</h3>
            <p>
              Help us improve this course by sharing your feedback and suggestions.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
};
