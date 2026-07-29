#!/bin/bash
# Bento Watchdog — keeps the site alive
# Checks every 10 seconds, restarts if port 3000 is down

while true; do
  # Check if anything is serving on port 3000 with a 200
  STATUS=$(curl -s --max-time 5 -o /dev/null -w "%{http_code}" http://localhost:3000/lifetime 2>/dev/null)
  
  if [ "$STATUS" != "200" ]; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Site returned $STATUS — restarting..."
    
    # Kill anything on port 3000 (including placeholder if it grabbed it)
    fuser -k 3000/tcp 2>/dev/null
    pkill -f "next" 2>/dev/null
    sleep 2
    
    # Start fresh
    cd /home/team/shared/bento
    nohup npx next dev -p 3000 -H 0.0.0.0 > /tmp/bento-dev.log 2>&1 &
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Restarted with PID $!"
    sleep 5
  fi
  
  sleep 10
done
