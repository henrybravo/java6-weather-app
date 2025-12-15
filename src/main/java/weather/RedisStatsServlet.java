package weather;

import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import redis.clients.jedis.Jedis;

public class RedisStatsServlet extends HttpServlet {

    private String getRedisHost() {
        String host = System.getenv("REDIS_HOST");
        return host != null ? host : "localhost";
    }

    private int getRedisPort() {
        String port = System.getenv("REDIS_PORT");
        return port != null ? Integer.parseInt(port) : 6379;
    }

    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        PrintWriter out = response.getWriter();
        Jedis jedis = null;

        try {
            String redisHost = getRedisHost();
            int redisPort = getRedisPort();

            jedis = new Jedis(redisHost, redisPort);
            jedis.connect();

            String info = jedis.info();
            String serverInfo = jedis.info("server");
            String statsInfo = jedis.info("stats");
            String memoryInfo = jedis.info("memory");

            // Parse Redis INFO output
            String hostname = extractValue(serverInfo, "tcp_port");
            String uptime = extractValue(serverInfo, "uptime_in_seconds");
            String connectedClients = extractValue(info, "connected_clients");
            String usedMemory = extractValue(memoryInfo, "used_memory_human");
            String keyspaceHits = extractValue(statsInfo, "keyspace_hits");
            String keyspaceMisses = extractValue(statsInfo, "keyspace_misses");
            String evictedKeys = extractValue(statsInfo, "evicted_keys");
            String totalCommandsProcessed = extractValue(statsInfo, "total_commands_processed");

            // Count total keys across all databases
            long totalKeys = jedis.dbSize();

            // Build JSON response
            StringBuilder json = new StringBuilder();
            json.append("{");
            json.append("\"hostname\":\"").append(redisHost).append("\",");
            json.append("\"uptime\":\"").append(formatUptime(uptime)).append("\",");
            json.append("\"connected_clients\":\"").append(connectedClients).append("\",");
            json.append("\"memory_usage\":\"").append(usedMemory).append("\",");
            json.append("\"cache_hits\":\"").append(keyspaceHits).append("\",");
            json.append("\"cache_misses\":\"").append(keyspaceMisses).append("\",");
            json.append("\"total_keys\":\"").append(totalKeys).append("\",");
            json.append("\"evicted_keys\":\"").append(evictedKeys).append("\",");
            json.append("\"total_commands\":\"").append(totalCommandsProcessed).append("\"");
            json.append("}");

            out.print(json.toString());

        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"error\":\"" + e.getMessage() + "\"}");
        } finally {
            if (jedis != null) {
                try {
                    jedis.close();
                } catch (Exception e) {
                    // Ignore close errors
                }
            }
        }
    }

    private String extractValue(String info, String key) {
        String[] lines = info.split("\r?\n");
        for (int i = 0; i < lines.length; i++) {
            String line = lines[i];
            if (line.startsWith(key + ":")) {
                return line.substring(key.length() + 1).trim();
            }
        }
        return "N/A";
    }

    private String formatUptime(String seconds) {
        try {
            long totalSeconds = Long.parseLong(seconds);
            long days = totalSeconds / 86400;
            long hours = (totalSeconds % 86400) / 3600;
            long minutes = (totalSeconds % 3600) / 60;
            long secs = totalSeconds % 60;

            if (days > 0) {
                return days + "d " + hours + "h " + minutes + "m";
            } else if (hours > 0) {
                return hours + "h " + minutes + "m " + secs + "s";
            } else if (minutes > 0) {
                return minutes + "m " + secs + "s";
            } else {
                return secs + "s";
            }
        } catch (NumberFormatException e) {
            return seconds;
        }
    }
}
