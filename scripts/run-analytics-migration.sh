#!/bin/bash
# Run this script when you have direct database access to Supabase.
# The analytics_pageviews table needs to be created for pageview tracking to work.
# 
# Option A: Copy the SQL from supabase/migrations/00002_analytics.sql 
#           and paste it into the Supabase Dashboard SQL Editor:
#           https://supabase.com/dashboard/project/ipldyffvgsitzskautxp/sql/new
#
# Option B: Run this script if you have psql access:
#   PGPASSWORD='your-db-password' psql -h db.ipldyffvgsitzskautxp.supabase.co \
#     -U postgres -d postgres -f supabase/migrations/00002_analytics.sql
#
# Option C: Use the Supabase CLI (if linked):
#   npx supabase db push

echo "To create the analytics_pageviews table:"
echo ""
echo "1. Open: https://supabase.com/dashboard/project/ipldyffvgsitzskautxp/sql/new"
echo "2. Paste the contents of: supabase/migrations/00002_analytics.sql"
echo "3. Click Run"
echo ""
echo "Migration file location:"
echo "  $(pwd)/supabase/migrations/00002_analytics.sql"
