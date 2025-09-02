# Manually install community nodes from npm[#](https://docs.n8n.io/integrations/community-nodes/installation/manual-install/#manually-install-community-nodes-from-npm "Permanent link")
You can manually install community nodes from the npm registry on self-hosted n8n.
You need to manually install community nodes in the following circumstances:
  * Your n8n instance runs in queue mode.
  * You want to install [private packages](https://docs.npmjs.com/creating-and-publishing-private-packages).


## Install a community node[#](https://docs.n8n.io/integrations/community-nodes/installation/manual-install/#install-a-community-node "Permanent link")
Access your Docker shell:
```
1
```
| ```
dockerexec
```
  
---|---  
Create `~/.n8n/nodes` if it doesn't already exist, and navigate into it:
```
1
2
```
| ```
mkdircd
```
  
---|---  
Install the node:
```
1
```
| ```
npm
```
  
---|---  
Then restart n8n.
## Uninstall a community node[#](https://docs.n8n.io/integrations/community-nodes/installation/manual-install/#uninstall-a-community-node "Permanent link")
Access your Docker shell:
```
1
```
| ```
dockerexec
```
  
---|---  
Run npm uninstall:
```
1
```
| ```
npm
```
  
---|---  
## Upgrade a community node[#](https://docs.n8n.io/integrations/community-nodes/installation/manual-install/#upgrade-a-community-node "Permanent link")
Breaking changes in versions
Node developers may introduce breaking changes in new versions of their nodes. A breaking change is an update that breaks previous functionality. Depending on the node versioning approach that a node developer chooses, upgrading to a version with a breaking change could cause all workflows using the node to break. Be careful when upgrading your nodes. If you find that an upgrade causes issues, you can [downgrade](https://docs.n8n.io/integrations/community-nodes/installation/manual-install/#upgrade-or-downgrade-to-a-specific-version).
### Upgrade to the latest version[#](https://docs.n8n.io/integrations/community-nodes/installation/manual-install/#upgrade-to-the-latest-version "Permanent link")
Access your Docker shell:
```
1
```
| ```
dockerexec
```
  
---|---  
Run npm update:
```
1
```
| ```
npm
```
  
---|---  
### Upgrade or downgrade to a specific version[#](https://docs.n8n.io/integrations/community-nodes/installation/manual-install/#upgrade-or-downgrade-to-a-specific-version "Permanent link")
Access your Docker shell:
```
1
```
| ```
dockerexec
```
  
---|---  
Run npm uninstall to remove the current version:
```
1
```
| ```
npm
```
  
---|---  
Run npm install with the version specified:
```
1
2
```
| ```
# Replace 2.1.0 with your version number
npm
```
  
---|---  
Chat with the docs
This page was ![Thumbs up](https://docs.n8n.io/_images/assets/thumb_up.png)Helpful  ![Thumbs down](https://docs.n8n.io/_images/assets/thumb_down.png)Not helpful 
Thanks for your feedback! 
Submit 
We read all feedback personally
[ Previous  GUI installation  ](https://docs.n8n.io/integrations/community-nodes/installation/gui-install/) [ Next  Risks  ](https://docs.n8n.io/integrations/community-nodes/risks/)
