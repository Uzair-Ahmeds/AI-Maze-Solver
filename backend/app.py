from flask import Flask, request, jsonify
from flask_cors import CORS
from solver import bfs, dfs, a_star
import time

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/solve', methods=['POST'])
def solve():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid JSON input"}), 400

    maze = data.get('maze')
    start = tuple(data.get('start'))
    end = tuple(data.get('end'))
    algorithm = data.get('algorithm')

    if not all([maze, start, end, algorithm]):
        return jsonify({"error": "Missing required fields: maze, start, end, algorithm"}), 400

    try:
        start_time = time.perf_counter()
        
        result = None
        if algorithm.lower() == 'bfs':
            result = bfs(maze, start, end)
        elif algorithm.lower() == 'dfs':
            result = dfs(maze, start, end)
        elif algorithm.lower() == 'a_star':
            result = a_star(maze, start, end)
        else:
            return jsonify({"error": f"Algorithm '{algorithm}' not supported. Use 'bfs', 'dfs', or 'a_star'."}), 400
        
        end_time = time.perf_counter()
        execution_time = (end_time - start_time) * 1000  # Convert to ms

        if result:
            response_data = {
                "path": result["path"],
                "visited": result["visited"],
                "execution_time_ms": round(execution_time, 2)
            }
            return jsonify(response_data)
        else:
            return jsonify({"error": "No path found"}), 404

    except Exception as e:
        app.logger.error(f"An error occurred: {e}")
        return jsonify({"error": "An internal server error occurred"}), 500

if __name__ == '__main__':
    app.run(debug=True)
