// Fetch and display Redis statistics
function loadRedisStats() {
    var statsContent = document.getElementById('redis-stats-content');

    fetch('/api/redis-stats')
        .then(function(response) {
            if (!response.ok) {
                throw new Error('Failed to fetch Redis stats');
            }
            return response.json();
        })
        .then(function(data) {
            if (data.error) {
                statsContent.className = 'redis-error';
                statsContent.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error: ' + data.error;
                return;
            }

            var html = '<div class="redis-stats-grid">' +
                       '<div class="redis-stat-item">' +
                       '<span class="redis-stat-label">Host:</span>' +
                       '<span class="redis-stat-value">' + data.hostname + '</span>' +
                       '</div>' +
                       '<div class="redis-stat-item">' +
                       '<span class="redis-stat-label">Uptime:</span>' +
                       '<span class="redis-stat-value">' + data.uptime + '</span>' +
                       '</div>' +
                       '<div class="redis-stat-item">' +
                       '<span class="redis-stat-label">Clients:</span>' +
                       '<span class="redis-stat-value">' + data.connected_clients + '</span>' +
                       '</div>' +
                       '<div class="redis-stat-item">' +
                       '<span class="redis-stat-label">Memory:</span>' +
                       '<span class="redis-stat-value">' + data.memory_usage + '</span>' +
                       '</div>' +
                       '<div class="redis-stat-item">' +
                       '<span class="redis-stat-label">Cache Hits:</span>' +
                       '<span class="redis-stat-value">' + data.cache_hits + '</span>' +
                       '</div>' +
                       '<div class="redis-stat-item">' +
                       '<span class="redis-stat-label">Cache Misses:</span>' +
                       '<span class="redis-stat-value">' + data.cache_misses + '</span>' +
                       '</div>' +
                       '<div class="redis-stat-item">' +
                       '<span class="redis-stat-label">Total Keys:</span>' +
                       '<span class="redis-stat-value">' + data.total_keys + '</span>' +
                       '</div>' +
                       '<div class="redis-stat-item">' +
                       '<span class="redis-stat-label">Evicted Keys:</span>' +
                       '<span class="redis-stat-value">' + data.evicted_keys + '</span>' +
                       '</div>' +
                       '<div class="redis-stat-item" style="grid-column: span 2;">' +
                       '<span class="redis-stat-label">Total Commands:</span>' +
                       '<span class="redis-stat-value">' + data.total_commands + '</span>' +
                       '</div>' +
                       '</div>';

            statsContent.className = '';
            statsContent.innerHTML = html;
        })
        .catch(function(error) {
            console.error('Error loading Redis stats:', error);
            statsContent.className = 'redis-error';
            statsContent.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Unable to connect to Redis';
        });
}

// Load stats on page load
loadRedisStats();

// Refresh stats every 5 seconds
setInterval(loadRedisStats, 5000);
