from collections import deque
import heapq
from utils import get_neighbors, reconstruct_path
import heapq

def bfs(maze, start, end):
    """
    Solves a maze using the Breadth-First Search (BFS) algorithm.
    BFS guarantees finding the shortest path in an unweighted grid.

    Args:
        maze (list of list of int): 2D array representing the maze (0=path, 1=wall).
        start (tuple): Starting coordinates (row, col).
        end (tuple): Ending coordinates (row, col).

    Returns:
        dict: A dictionary containing the "path" and "visited" nodes.
              Returns None if no path is found.
    """
    # A queue for the nodes to visit, initialized with the start node
    queue = deque([start])
    
    # A set to keep track of visited nodes to avoid cycles and redundant work
    visited = {start}
    
    # A dictionary to store the parent of each node, essential for path reconstruction
    parent = {start: None}

    # Continue the search as long as there are nodes in the queue
    while queue:
        # Get the next node to process from the front of the queue
        current_node = queue.popleft()

        # If we have reached the end, reconstruct and return the path
        if current_node == end:
            path = reconstruct_path(parent, start, end)
            return {
                "path": path,
                "visited": list(visited)
            }

        # Explore the neighbors of the current node
        for neighbor in get_neighbors(maze, current_node):
            if neighbor not in visited:
                # Mark the neighbor as visited
                visited.add(neighbor)
                # Record the parent of the neighbor
                parent[neighbor] = current_node
                # Add the neighbor to the queue to be explored later
                queue.append(neighbor)
    
    # If the queue becomes empty and the end was not reached, there is no path
    return None


def dfs(maze, start, end):
    """
    Solves a maze using the Depth-First Search (DFS) algorithm.
    DFS explores as far as possible along each branch before backtracking.

    Args:
        maze (list of list of int): 2D array representing the maze (0=path, 1=wall).
        start (tuple): Starting coordinates (row, col).
        end (tuple): Ending coordinates (row, col).

    Returns:
        dict: A dictionary containing the "path" and "visited" nodes.
              Returns None if no path is found.
    """
    # A stack for the nodes to visit, initialized with the start node
    stack = [start]
    
    # A set to keep track of visited nodes
    visited = {start}
    
    # A dictionary to store the parent of each node for path reconstruction
    parent = {start: None}

    # Continue the search as long as there are nodes in the stack
    while stack:
        # Get the next node to process from the top of the stack
        current_node = stack.pop()

        # If we have reached the end, reconstruct and return the path
        if current_node == end:
            path = reconstruct_path(parent, start, end)
            return {
                "path": path,
                "visited": list(visited)
            }

        # Explore the neighbors of the current node
        for neighbor in get_neighbors(maze, current_node):
            if neighbor not in visited:
                # Mark the neighbor as visited
                visited.add(neighbor)
                # Record the parent of the neighbor
                parent[neighbor] = current_node
                # Add the neighbor to the stack to be explored next
                stack.append(neighbor)
    
    # If the stack becomes empty and the end was not reached, there is no path
    return None


def a_star(maze, start, end):
    """
    Solves a maze using the A* (A-Star) search algorithm.
    A* is an informed search algorithm that finds the shortest path by using a heuristic.

    Args:
        maze (list of list of int): 2D array representing the maze (0=path, 1=wall).
        start (tuple): Starting coordinates (row, col).
        end (tuple): Ending coordinates (row, col).

    Returns:
        dict: A dictionary containing the "path" and "visited" nodes.
              Returns None if no path is found.
    """
    def manhattan_distance(p1, p2):
        """Heuristic function: Manhattan distance between two points."""
        return abs(p1[0] - p2[0]) + abs(p1[1] - p2[1])

    # Priority queue for nodes to visit (f_score, node)
    open_set = [(0, start)]
    
    # A set to keep track of nodes that have been evaluated
    visited = set()
    
    # Dictionary to store the parent of each node for path reconstruction
    parent = {start: None}
    
    # Cost from start to the current node (g_score)
    g_score = {start: 0}
    
    # Estimated cost from start to end through the current node (f_score = g_score + heuristic)
    f_score = {start: manhattan_distance(start, end)}

    while open_set:
        # Get the node with the lowest f_score from the priority queue
        _, current_node = heapq.heappop(open_set)
        
        # Add to visited set for visualization purposes
        visited.add(current_node)

        # If we have reached the end, reconstruct and return the path
        if current_node == end:
            path = reconstruct_path(parent, start, end)
            return {
                "path": path,
                "visited": list(visited)
            }

        # Explore the neighbors of the current node
        for neighbor in get_neighbors(maze, current_node):
            # The distance from start to a neighbor is the distance from start to current + 1
            tentative_g_score = g_score[current_node] + 1

            # If this path to the neighbor is better than any previous one, record it
            if tentative_g_score < g_score.get(neighbor, float('inf')):
                parent[neighbor] = current_node
                g_score[neighbor] = tentative_g_score
                f_score[neighbor] = tentative_g_score + manhattan_distance(neighbor, end)
                heapq.heappush(open_set, (f_score[neighbor], neighbor))
    
    # If the open set is empty and the end was not reached, there is no path
    return None

# --- Algorithm Dispatcher ---
def solve_maze(maze, start, end, algorithm):
    """
    Dispatches to the appropriate maze-solving algorithm.
    """
    if algorithm.lower() == 'bfs':
        return bfs(maze, start, end)
    # Add other algorithms here, e.g., 'dfs', 'a_star'
    # elif algorithm.lower() == 'dfs':
    #     return dfs(maze, start, end)
    else:
        return None
