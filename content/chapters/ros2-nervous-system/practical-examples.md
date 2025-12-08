---
title: Practical Implementation Patterns
sidebar_position: 3
description: Applied ROS 2 concepts in humanoid robotics applications
---

# Practical Implementation Patterns

## Introduction

This section covers practical implementation patterns of ROS 2 concepts in humanoid robotics applications. After understanding the fundamentals of nodes, topics, services, and actions, this section demonstrates how to apply these concepts to real-world humanoid robot systems.

## Multi-Node Coordination in Humanoid Robots

### Sensor Integration Pattern

In humanoid robots, multiple sensors (IMU, cameras, joint encoders, force sensors) need to be integrated seamlessly:

```python
# Example: Sensor fusion node
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import JointState, Imu, Image

class SensorFusionNode(Node):
    def __init__(self):
        super().__init__('sensor_fusion_node')
        self.joint_sub = self.create_subscription(JointState, 'joint_states', self.joint_callback, 10)
        self.imu_sub = self.create_subscription(Imu, 'imu/data', self.imu_callback, 10)
        self.fused_pub = self.create_publisher(JointState, 'fused_sensor_data', 10)

    def joint_callback(self, msg):
        # Process joint state data
        pass

    def imu_callback(self, msg):
        # Process IMU data
        pass
```

### Control Architecture Pattern

Humanoid robots typically use a hierarchical control architecture:

1. **High-level planning nodes**: Path planning, motion planning
2. **Mid-level control nodes**: Balance control, trajectory generation
3. **Low-level control nodes**: Joint control, actuator interfaces

## Communication Design Patterns

### Publisher-Subscriber Pattern in Humanoid Robotics

```cpp
// Example: Joint command publisher
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/float64_multi_array.hpp"

class JointCommandPublisher : public rclcpp::Node
{
public:
    JointCommandPublisher()
    : Node("joint_command_publisher")
    {
        publisher_ = this->create_publisher<std_msgs::msg::Float64MultiArray>("joint_commands", 10);
        timer_ = this->create_wall_timer(
            50ms, std::bind(&JointCommandPublisher::publish_commands, this));
    }

private:
    void publish_commands()
    {
        auto message = std_msgs::msg::Float64MultiArray();
        // Fill with joint commands
        publisher_->publish(message);
    }
    rclcpp::TimerBase::SharedPtr timer_;
    rclcpp::Publisher<std_msgs::msg::Float64MultiArray>::SharedPtr publisher_;
};
```

### Service-Based Control Pattern

Services are used for operations that require a request-response pattern:

```python
# Example: Robot pose reset service
from rclpy.node import Node
from example_interfaces.srv import Trigger

class RobotResetService(Node):
    def __init__(self):
        super().__init__('robot_reset_service')
        self.srv = self.create_service(Trigger, 'reset_robot_pose', self.reset_pose_callback)

    def reset_pose_callback(self, request, response):
        # Reset robot to default pose
        self.get_logger().info('Resetting robot pose...')
        response.success = True
        response.message = 'Robot pose reset successfully'
        return response
```

## Best Practices for Humanoid Robotics

### Node Design Considerations

- Keep nodes focused on a single responsibility
- Design for real-time constraints where applicable
- Implement proper error handling and recovery mechanisms
- Use appropriate Quality of Service (QoS) settings

### Resource Management

- Implement lifecycle nodes for complex systems
- Monitor resource usage (CPU, memory, bandwidth)
- Design for graceful degradation under load

## Summary

This section demonstrated practical implementation patterns for applying ROS 2 concepts to humanoid robotics. These patterns provide a foundation for building robust and maintainable robotic systems.

## Next Steps

Continue to [Advanced Patterns](./advanced-patterns.md) to learn about more sophisticated ROS 2 features and considerations for humanoid robotics applications.