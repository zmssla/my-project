module.exports = {
  apps: [{
    name: 'gaming-pm-portfolio',
    script: 'server.js',
    instances: 1,
    exec_mode: 'fork',
    watch: ['index.html', 'styles.css', 'script.js', 'server.js'],
    watch_delay: 1000,
    ignore_watch: ['node_modules', 'logs', '*.log'],
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    log_file: 'logs/combined.log',
    out_file: 'logs/out.log',
    error_file: 'logs/error.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    max_memory_restart: '200M',
    restart_delay: 4000,
    max_restarts: 10,
    min_uptime: '10s'
  }]
};