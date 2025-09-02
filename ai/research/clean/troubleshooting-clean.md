# Troubleshooting and errors[#](https://docs.n8n.io/integrations/community-nodes/troubleshooting/#troubleshooting-and-errors "Permanent link")
## Error: Missing packages[#](https://docs.n8n.io/integrations/community-nodes/troubleshooting/#error-missing-packages "Permanent link")
n8n installs community nodes directly onto the hard disk. The files must be available at startup for n8n to load them. If the packages aren't available at startup, you get an error warning of missing packages.
If running n8n using Docker: depending on your Docker setup, you may lose the packages when you recreate your container or upgrade your n8n version. You must either:
  * Persist the contents of the `~/.n8n/nodes` directory. This is the best option. If you follow the [Docker installation](https://docs.n8n.io/hosting/installation/docker/) guide, the setup steps include persisting this directory.
  * Set the `N8N_REINSTALL_MISSING_PACKAGES` environment variable to `true`.


The second option might increase startup time and may cause health checks to fail.
## Prevent loading community nodes on n8n cloud[#](https://docs.n8n.io/integrations/community-nodes/troubleshooting/#prevent-loading-community-nodes-on-n8n-cloud "Permanent link")
If your n8n cloud instance crashes and fails to start, you can prevent installed community nodes from loading on instance startup. Visit the [Cloud Admin Panel](https://docs.n8n.io/manage-cloud/cloud-admin-dashboard/) > **Manage** and toggle **Disable all community nodes** to **`true`**. This toggle is only visible when you allow community node installation.
Chat with the docs
This page was ![Thumbs up](https://docs.n8n.io/_images/assets/thumb_up.png)Helpful  ![Thumbs down](https://docs.n8n.io/_images/assets/thumb_down.png)Not helpful 
Thanks for your feedback! 
Submit 
We read all feedback personally
[ Previous  Using community nodes  ](https://docs.n8n.io/integrations/community-nodes/usage/) [ Next  Building community nodes  ](https://docs.n8n.io/integrations/community-nodes/build-community-nodes/)
