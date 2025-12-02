/**
 * Google AI News Daily - Scheduler
 * Version: 1.0.0
 * Description: Schedules automatic news collection
 */

const cron = require('node-cron');
const { collectAllNews } = require('./newsCollector');

const VERSION = '1.0.0';

/**
 * Initialize news collection scheduler
 * DISABLED: Automatic scheduling is currently disabled
 * Use the manual "Refresh News" button in the UI to collect news
 */
function initScheduler() {
  console.log('📅 Scheduler: DISABLED');
  console.log('   Automatic news collection is turned off');
  console.log('   Use the "Refresh News" button to manually collect news\n');

  // DISABLED: Automatic scheduling
  // Uncomment the code below to enable automatic daily news collection at 7:00 AM
  /*
  const schedule = '0 7 * * *';

  console.log('📅 Scheduler initialized');
  console.log(`   Schedule: Every day at 7:00 AM`);
  console.log(`   Timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}\n`);

  cron.schedule(schedule, async () => {
    console.log(`\n🔔 Scheduled task triggered at ${new Date().toLocaleString()}`);
    try {
      await collectAllNews();
    } catch (error) {
      console.error('Error in scheduled news collection:', error);
    }
  });

  // Also collect news immediately on startup
  console.log('🚀 Collecting initial news on startup...');
  collectAllNews().catch(error => {
    console.error('Error in initial news collection:', error);
  });
  */
}

module.exports = { initScheduler };
