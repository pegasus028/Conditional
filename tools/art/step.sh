#!/bin/bash
# step.sh <scratch>: extract the newest captured image from the tool-results folder
S=$1; F=$(ls -t /root/.claude/projects/-home-claude/61a6e5fb-671b-5db3-a2aa-0a3d56df510a/tool-results/mcp-remote-devices-Claude_Browser__javascript_tool-*.txt | head -1)
python3 "$(dirname "$0")/grab.py" "$F" "$S" && rm -f "$F"
