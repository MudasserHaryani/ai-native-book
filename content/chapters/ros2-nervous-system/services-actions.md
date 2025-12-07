---
title: Services and Actions
sidebar_position: 3
description: Synchronous and asynchronous communication patterns in ROS 2
---

# Services and Actions

## Introduction

In the previous section, we introduced topics as the primary asynchronous communication mechanism in ROS 2. While topics are excellent for continuous data streaming, there are scenarios where you need more structured communication patterns. This section explores two such patterns: Services for synchronous request/response communication and Actions for goal-oriented asynchronous communication with feedback.

## Services: Synchronous Request/Response

**Services** provide a synchronous communication pattern where a client sends a request to a server and waits for a response. This pattern is ideal when you need to ensure a specific action has been completed or when you need a specific result from a computation.

### Key Characteristics of Services:
- Synchronous communication (client waits for response)
- Request/Response pattern
- One-to-one communication (one client, one server)
- Blocking until response is received or timeout occurs
- Defined by .srv files with request and response message types

### When to Use Services:
- Requesting specific data from a sensor
- Triggering a specific action that returns a result
- Performing calculations and getting the outcome
- Configuration changes that need confirmation

### Service Definition (.srv file):
```
# Request message
int64 a
int64 b
---
# Response message
int64 sum
```

### Service Server Implementation (Python):
```python
from add_two_ints_srv.srv import AddTwoInts
import rclpy
from rclpy.node import Node

class AddTwoIntsService(Node):
    def __init__(self):
        super().__init__('add_two_ints_service')
        self.srv = self.create_service(
            AddTwoInts,
            'add_two_ints',
            self.add_two_ints_callback
        )

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Returning {response.sum}')
        return response

def main():
    rclpy.init()
    add_two_ints_service = AddTwoIntsService()
    rclpy.spin(add_two_ints_service)
    add_two_ints_service.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Service Client Implementation (Python):
```python
from add_two_ints_srv.srv import AddTwoInts
import rclpy
from rclpy.node import Node

class AddTwoIntsClient(Node):
    def __init__(self):
        super().__init__('add_two_ints_client')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')

        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Service not available, waiting again...')

        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        future = self.cli.call_async(self.req)
        return future

def main():
    rclpy.init()
    add_two_ints_client = AddTwoIntsClient()

    future = add_two_ints_client.send_request(1, 2)
    rclpy.spin_until_future_complete(add_two_ints_client, future)

    response = future.result()
    add_two_ints_client.get_logger().info(f'Result: {response.sum}')

    add_two_ints_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Actions: Asynchronous Goal-Oriented Communication

**Actions** provide a more sophisticated communication pattern for long-running tasks that require feedback, goal preemption, and result reporting. Actions are ideal for tasks like navigation, manipulation, or any process that takes time and may need monitoring or cancellation.

### Key Characteristics of Actions:
- Asynchronous communication with goal/recommendation/cancel semantics
- Provides feedback during execution
- Supports preemption (cancellation)
- Goal/Feedback/Result pattern
- Defined by .action files with goal, result, and feedback message types

### When to Use Actions:
- Navigation tasks (moving to a specific location)
- Manipulation tasks (grasping objects)
- Long-running computations
- Tasks requiring progress monitoring
- Operations that might need cancellation

### Action Definition (.action file):
```
# Goal: Order of Fibonacci sequence to generate
int32 order
---
# Result: Complete Fibonacci sequence
int32[] sequence
---
# Feedback: Current sequence being generated
int32[] sequence
```

### Action Server Implementation (Python):
```python
import rclpy
from rclpy.action import ActionServer, CancelResponse, GoalResponse
from rclpy.node import Node
from example_interfaces.action import Fibonacci

class FibonacciActionServer(Node):
    def __init__(self):
        super().__init__('fibonacci_action_server')
        self._action_server = ActionServer(
            self,
            Fibonacci,
            'fibonacci',
            self.execute_callback,
            goal_callback=self.goal_callback,
            cancel_callback=self.cancel_callback
        )

    def goal_callback(self, goal_request):
        self.get_logger().info('Received goal request')
        return GoalResponse.ACCEPT

    def cancel_callback(self, goal_handle):
        self.get_logger().info('Received cancel request')
        return CancelResponse.ACCEPT

    def execute_callback(self, goal_handle):
        self.get_logger().info('Executing goal...')

        # Create feedback message
        feedback_msg = Fibonacci.Feedback()
        feedback_msg.sequence = [0, 1]

        # Execute the action
        for i in range(1, goal_handle.request.order):
            # Check if there's a cancel request
            if goal_handle.is_cancel_requested:
                goal_handle.canceled()
                self.get_logger().info('Goal canceled')
                return Fibonacci.Result()

            # Update feedback
            feedback_msg.sequence.append(
                feedback_msg.sequence[i] + feedback_msg.sequence[i-1])

            # Publish feedback
            goal_handle.publish_feedback(feedback_msg)

            # Sleep to simulate work
            time.sleep(0.1)

        # Complete the goal
        goal_handle.succeed()
        result = Fibonacci.Result()
        result.sequence = feedback_msg.sequence
        self.get_logger().info('Goal succeeded')
        return result

def main():
    rclpy.init()
    fibonacci_action_server = FibonacciActionServer()
    rclpy.spin(fibonacci_action_server)
    fibonacci_action_server.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    import time
    main()
```

### Action Client Implementation (Python):
```python
import rclpy
from rclpy.action import ActionClient
from rclpy.node import Node
from example_interfaces.action import Fibonacci

class FibonacciActionClient(Node):
    def __init__(self):
        super().__init__('fibonacci_action_client')
        self._action_client = ActionClient(
            self,
            Fibonacci,
            'fibonacci'
        )

    def send_goal(self, order):
        goal_msg = Fibonacci.Goal()
        goal_msg.order = order

        self._action_client.wait_for_server()
        self._send_goal_future = self._action_client.send_goal_async(
            goal_msg,
            feedback_callback=self.feedback_callback
        )

        self._send_goal_future.add_done_callback(self.goal_response_callback)

    def goal_response_callback(self, future):
        goal_handle = future.result()
        if not goal_handle.accepted:
            self.get_logger().info('Goal rejected')
            return

        self.get_logger().info('Goal accepted')
        self._get_result_future = goal_handle.get_result_async()
        self._get_result_future.add_done_callback(self.get_result_callback)

    def feedback_callback(self, feedback_msg):
        feedback = feedback_msg.feedback
        self.get_logger().info(f'Received feedback: {feedback.sequence}')

    def get_result_callback(self, future):
        result = future.result().result
        self.get_logger().info(f'Result: {result.sequence}')

def main():
    rclpy.init()
    fibonacci_action_client = FibonacciActionClient()

    fibonacci_action_client.send_goal(10)
    rclpy.spin(fibonacci_action_client)

    fibonacci_action_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Comparison: Topics vs Services vs Actions

| Feature | Topics | Services | Actions |
|---------|--------|----------|---------|
| Communication Type | Asynchronous | Synchronous | Asynchronous |
| Pattern | Publish/Subscribe | Request/Response | Goal/Feedback/Result |
| Use Case | Streaming data | Specific queries | Long-running tasks |
| Feedback | No | No (only response) | Yes |
| Cancellation | No | No | Yes |
| Blocking | No | Yes | No |

## Practical Example: Humanoid Robotics Application

In a humanoid robot system, these communication patterns work together:

- **Topics**: Sensor data (IMU, camera feeds), motor commands
- **Services**: Request specific sensor calibration, trigger emergency stop
- **Actions**: Navigate to location, grasp object, perform complex movement sequence

This combination allows for a robust and responsive robotic system that can handle both continuous data flows and discrete goal-oriented tasks.

## Summary

Services and Actions provide essential communication patterns beyond simple topic-based publishing/subscribing:

- **Services** offer synchronous request/response for immediate results
- **Actions** provide sophisticated goal-oriented communication with feedback and cancellation
- Choose the appropriate pattern based on your specific communication needs
- Humanoid robotics applications often combine all three patterns for optimal system design