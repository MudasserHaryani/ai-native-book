---
title: Nodes, Topics, Services and Actions
sidebar_position: 2
description: Core communication patterns in ROS 2
---

# Nodes, Topics, Services and Actions

## Introduction

In ROS 2, communication between different parts of a robot system happens through several distinct patterns. Understanding these patterns is fundamental to designing effective robotic systems. This section covers the four primary communication mechanisms: Nodes, Topics, Services, and Actions.

## Core Concept Definitions

### Node
A **node** is an executable that uses ROS 2 to communicate with other nodes. It represents a single function within the robot system and is the fundamental building block of a ROS 2 program.

**Key Characteristics:**
- An independent process that performs a specific function
- Can be written in different programming languages (C++, Python, etc.)
- Communicates with other nodes through topics, services, and actions
- Managed by the ROS 2 runtime system

### Topic
A **topic** enables asynchronous communication between nodes using a publish/subscribe model. This is the most common communication pattern in ROS 2, ideal for streaming data like sensor readings or motor commands.

**Key Characteristics:**
- One-to-many communication (one publisher, multiple subscribers)
- Asynchronous and non-blocking
- Data is published continuously until the publisher stops
- Uses message queues to handle timing differences

### Service
A **service** provides synchronous request/response communication between nodes. This pattern is ideal when you need a specific response to a request, such as requesting sensor data or triggering a specific action.

**Key Characteristics:**
- Synchronous communication (request-response model)
- One-to-one communication (one client, one server)
- Blocking until response is received
- Defined by .srv files with request and response message types

### Action
An **action** provides asynchronous goal-oriented communication with feedback. This pattern is ideal for long-running tasks where you need to track progress, send cancel requests, or receive periodic updates.

**Key Characteristics:**
- Asynchronous communication with goal/recommendation/cancel semantics
- Provides feedback during execution
- Supports preemption (cancellation)
- Defined by .action files with goal, result, and feedback message types

## Nodes (Detailed)

A **node** is an executable that uses ROS 2 to communicate with other nodes. As established in the definitions above, nodes are the fundamental building blocks of a ROS 2 program. Each node represents a specific function within the robot system, such as sensor data processing, path planning, or motor control.

### Key Characteristics of Nodes:
- Each node runs as a separate process
- Nodes can be written in different programming languages (C++, Python, etc.)
- Nodes communicate with each other through topics, services, and actions
- Nodes are managed by the ROS 2 runtime system

### Creating a Node in Python:
```python
import rclpy
from rclpy.node import Node

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1
```

### Creating a Node in C++:
```cpp
#include <chrono>
#include <functional>
#include <memory>
#include <string>
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

using namespace std::chrono_literals;

class MinimalPublisher : public rclcpp::Node
{
public:
    MinimalPublisher()
    : Node("minimal_publisher"), count_(0)
    {
        publisher_ = this->create_publisher<std_msgs::msg::String>("topic", 10);
        timer_ = this->create_wall_timer(
            500ms, std::bind(&MinimalPublisher::timer_callback, this));
    }

private:
    void timer_callback()
    {
        auto message = std_msgs::msg::String();
        message.data = "Hello, world! " + std::to_string(count_++);
        RCLCPP_INFO(this->get_logger(), "Publishing: '%s'", message.data.c_str());
        publisher_->publish(message);
    }
    rclcpp::TimerBase::SharedPtr timer_;
    rclcpp::Publisher<std_msgs::msg::String>::SharedPtr publisher_;
    size_t count_;
};
```

## Topics

**Topics** enable asynchronous communication between nodes using a publish/subscribe model. This is the most common communication pattern in ROS 2, ideal for streaming data like sensor readings or motor commands.

### Key Characteristics of Topics:
- One-to-many communication (one publisher, multiple subscribers)
- Asynchronous and non-blocking
- Data is published continuously until the publisher stops
- Uses message queues to handle timing differences

### Publisher Example (Python):
```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class Talker(Node):
    def __init__(self):
        super().__init__('talker')
        self.publisher = self.create_publisher(String, 'chatter', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello ROS 2 World'
        self.publisher.publish(msg)
        self.get_logger().info(f'Publishing: {msg.data}')
```

### Subscriber Example (Python):
```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class Listener(Node):
    def __init__(self):
        super().__init__('listener')
        self.subscription = self.create_subscription(
            String,
            'chatter',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: {msg.data}')
```

## Services

**Services** provide synchronous request/response communication between nodes. This pattern is ideal when you need a specific response to a request, such as requesting sensor data or triggering a specific action.

### Key Characteristics of Services:
- Synchronous communication (request-response model)
- One-to-one communication (one client, one server)
- Blocking until response is received
- Defined by .srv files with request and response message types

### Service Server Example (Python):
```python
from add_two_ints_srv.srv import AddTwoInts
import rclpy
from rclpy.node import Node

class MinimalService(Node):
    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Returning {response.sum}')
        return response
```

### Service Client Example (Python):
```python
from add_two_ints_srv.srv import AddTwoInts
import rclpy
from rclpy.node import Node

class MinimalClient(Node):
    def __init__(self):
        super().__init__('minimal_client')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        self.future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()
```

## Actions

**Actions** provide asynchronous goal-oriented communication with feedback. This pattern is ideal for long-running tasks where you need to track progress, send cancel requests, or receive periodic updates.

### Key Characteristics of Actions:
- Asynchronous communication with goal/recommendation/cancel semantics
- Provides feedback during execution
- Supports preemption (cancellation)
- Defined by .action files with goal, result, and feedback message types

### Action Server Example (Python):
```python
import rclpy
from rclpy.action import ActionServer
from rclpy.node import Node
from example_interfaces.action import Fibonacci

class FibonacciActionServer(Node):
    def __init__(self):
        super().__init__('fibonacci_action_server')
        self._action_server = ActionServer(
            self,
            Fibonacci,
            'fibonacci',
            self.execute_callback)

    def execute_callback(self, goal_handle):
        self.get_logger().info('Executing goal...')

        feedback_msg = Fibonacci.Feedback()
        feedback_msg.sequence = [0, 1]

        for i in range(1, goal_handle.request.order):
            if goal_handle.is_cancel_requested:
                goal_handle.canceled()
                self.get_logger().info('Goal canceled')
                return Fibonacci.Result()

            feedback_msg.sequence.append(
                feedback_msg.sequence[i] + feedback_msg.sequence[i-1])

            goal_handle.publish_feedback(feedback_msg)

        goal_handle.succeed()
        result = Fibonacci.Result()
        result.sequence = feedback_msg.sequence
        return result
```

## Summary

Understanding these four communication patterns is crucial for effective ROS 2 development:

- **Nodes**: The basic execution units that perform specific functions
- **Topics**: For continuous data streaming (sensors, commands)
- **Services**: For request/response interactions (specific queries)
- **Actions**: For long-running tasks with feedback and cancellation

Each pattern serves different use cases in robotic systems, and effective robot design often combines multiple patterns within a single system.