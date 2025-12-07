---
title: ROS 2 - Robotic Nervous System
sidebar_position: 1
description: Understanding ROS 2 as the nervous system of robots
---

# ROS 2 - Robotic Nervous System

## Introduction

Welcome to the ROS 2 - Robotic Nervous System chapter of the Physical AI & Humanoid Robotics course. This foundational module will introduce you to ROS 2 (Robot Operating System 2), which serves as the "nervous system" of robots by providing the communication infrastructure that allows different components of a robot to work together seamlessly.

ROS 2 is a middleware framework that provides services such as hardware abstraction, device drivers, libraries, visualizers, message-passing, package management, and more. It's essential for building complex robotic systems, particularly humanoid robots that require coordination between many different sensors, actuators, and processing units.

## ROS 2 Architecture Overview

The ROS 2 architecture is built on several key concepts that enable distributed robotic systems:

### Client Library Implementations
ROS 2 provides client libraries (rcl) that allow nodes to be written in different programming languages while maintaining consistent behavior. The most common implementations are:
- **rclcpp**: For C++ nodes
- **rclpy**: For Python nodes
- Additional libraries for other languages (Rust, Java, etc.)

### Middleware Infrastructure
ROS 2 uses DDS (Data Distribution Service) as its default middleware, providing:
- **Discovery**: Automatic discovery of nodes, topics, services, and actions
- **Communication**: Reliable message passing between nodes
- **Quality of Service**: Configurable policies for message delivery

### Execution Model
ROS 2 follows a distributed execution model where:
- Each node runs as a separate process
- Nodes can run on the same machine or distributed across multiple machines
- Communication happens through the middleware layer

### Package System
ROS 2 organizes code into packages that contain:
- Source code
- Launch files
- Configuration files
- Dependencies and build instructions
- Documentation and tests

## Core Components

The fundamental components of ROS 2 include:

- **Nodes**: Individual processes that perform specific functions
- **Topics**: Communication channels for publish/subscribe messaging
- **Services**: Synchronous request/response communication
- **Actions**: Asynchronous goal-oriented communication with feedback
- **Parameters**: Configuration values that can be changed at runtime
- **Launch files**: Configuration for starting multiple nodes together

## The "Nervous System" Analogy

Just as a biological nervous system coordinates different parts of an organism, ROS 2 coordinates different components of a robotic system:

- **Sensory Input**: Sensors publish data to topics (like sensory neurons)
- **Processing**: Nodes process information and make decisions (like the brain)
- **Motor Output**: Commands are sent to actuators (like motor neurons)
- **Feedback**: Sensors provide feedback about the results of actions (like proprioception)

This architecture enables complex robotic behaviors through the coordinated interaction of specialized components.

## Installation and Setup for Humanoid Robotics

To work with ROS 2 in the context of humanoid robotics, you'll need to install ROS 2 and set up your development environment. The following steps will help you get started:

### System Requirements
- Ubuntu 22.04 (Jammy) or equivalent Linux distribution
- Python 3.8 or higher
- At least 4GB RAM (8GB+ recommended for simulation)
- Sufficient disk space for ROS 2 packages and tools

### Installing ROS 2 Humble Hawksbill

ROS 2 Humble Hawksbill is the recommended LTS (Long Term Support) version for humanoid robotics development:

1. **Set up locale**:
   ```bash
   locale  # check for UTF-8
   sudo apt update && sudo apt install locales
   sudo locale-gen en_US.UTF-8
   ```

2. **Set up sources**:
   ```bash
   sudo apt update && sudo apt install curl gnupg lsb-release
   sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg
   echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(source /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null
   ```

3. **Install ROS 2**:
   ```bash
   sudo apt update
   sudo apt install ros-humble-desktop
   ```

4. **Install colcon build tools**:
   ```bash
   sudo apt install python3-colcon-common-extensions
   ```

5. **Source the setup file**:
   ```bash
   source /opt/ros/humble/setup.bash
   ```

### Setting up a Workspace for Humanoid Robotics

Create a workspace specifically for humanoid robotics development:

```bash
# Create the workspace directory
mkdir -p ~/ros2_humanoid_ws/src
cd ~/ros2_humanoid_ws

# Build the workspace (even though it's empty)
colcon build --symlink-install
```

### Install Additional Packages for Humanoid Robotics

For humanoid robotics applications, you may want to install additional packages:

```bash
sudo apt install ros-humble-navigation2 ros-humble-nav2-bringup
sudo apt install ros-humble-gazebo-ros-pkgs
sudo apt install ros-humble-xacro ros-humble-joint-state-publisher
sudo apt install ros-humble-robot-state-publisher
```

### Environment Setup

To make ROS 2 available in every terminal session, add these lines to your `~/.bashrc`:

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_humanoid_ws/install/setup.bash
```

### Verification

Test your installation by running a simple demo:

```bash
# In one terminal
ros2 run demo_nodes_cpp talker

# In another terminal
ros2 run demo_nodes_py listener
```

If you see messages being published and received, your installation is working correctly.

## Official ROS 2 Resources

For more detailed information about ROS 2 concepts and implementation, please refer to the official documentation:

- [ROS 2 Documentation](https://docs.ros.org/en/humble/)
- [ROS 2 Tutorials](https://docs.ros.org/en/humble/Tutorials.html)
- [ROS 2 Concepts](https://docs.ros.org/en/humble/Concepts.html)
- [ROS 2 Client Libraries](https://docs.ros.org/en/humble/How-To-Guides/Using-the-RCL-Client-Libraries.html)
- [ROS 2 Quality of Service Settings](https://docs.ros.org/en/humble/Concepts/About-Quality-of-Service-Settings.html)
- [ROS 2 Actions Documentation](https://docs.ros.org/en/humble/Tutorials/Actions.html)
- [ROS 2 Services Documentation](https://docs.ros.org/en/humble/Tutorials/Services.html)

These resources provide comprehensive coverage of all ROS 2 features and are regularly updated with the latest information and best practices.

## Differences Between ROS 1 and ROS 2

Understanding the differences between ROS 1 and ROS 2 is important for selecting the right framework for your humanoid robotics project and migrating existing systems. Here are the key distinctions:

### Architecture
- **ROS 1**: Uses a centralized master-slave architecture with a central ROS Master for name resolution
- **ROS 2**: Uses a distributed architecture based on DDS (Data Distribution Service) without a central master

### Middleware
- **ROS 1**: Custom transport layer built on top of TCP/UDP
- **ROS 2**: DDS-based middleware allowing for different implementations (Fast DDS, Cyclone DDS, RTI Connext DDS)

### Quality of Service (QoS)
- **ROS 1**: Limited QoS controls
- **ROS 2**: Rich QoS settings for reliability, durability, liveliness, and resource management

### Real-time Support
- **ROS 1**: Limited real-time capabilities
- **ROS 2**: Better real-time support with improved determinism

### Security
- **ROS 1**: No built-in security features
- **ROS 2**: Built-in security with authentication, access control, and encryption

### Multi-machine Communication
- **ROS 1**: Requires careful environment variable configuration (ROS_MASTER_URI, ROS_IP/ROS_HOSTNAME)
- **ROS 2**: Automatic discovery across machines with DDS

### Language Support
- **ROS 1**: Primarily C++ and Python
- **ROS 2**: Expanded support for C++, Python, Rust, Java, and others through client libraries

### Build System
- **ROS 1**: catkin build system based on CMake
- **ROS 2**: colcon build system supporting multiple build tools (ament_cmake, ament_python, etc.)

### Lifecycle Management
- **ROS 1**: Simple node lifecycle (init → run → shutdown)
- **ROS 2**: Advanced lifecycle nodes with configurable states and transitions

### Time Handling
- **ROS 1**: Basic time handling
- **ROS 2**: Improved time source handling including simulation time support

### Message Definition
- **ROS 1**: .msg, .srv, .action files with custom serialization
- **ROS 2**: Same file types but with improved type support and compatibility

For humanoid robotics applications, ROS 2's distributed architecture, improved real-time capabilities, and security features make it the preferred choice for production systems.

## Learning Objectives

By the end of this chapter, you will be able to:

### Conceptual Understanding
- Define the core components of ROS 2 architecture (nodes, topics, services, actions)
- Explain the role of ROS 2 as the "nervous system" of robots
- Describe the differences between ROS 1 and ROS 2

### Practical Application
- Create and run basic ROS 2 publisher-subscriber applications
- Implement service and action clients/servers
- Design multi-node ROS 2 systems for humanoid robotics applications

### Advanced Concepts
- Apply Quality of Service (QoS) settings appropriately
- Understand lifecycle nodes and parameter management
- Address edge cases like node failures and network partitions

## Prerequisites

- Basic programming knowledge (Python or C++)
- Understanding of robotics concepts
- Familiarity with command line interfaces

## Chapter Structure

This chapter is organized in progressive complexity:

1. [Nodes, Topics, Services and Actions](./nodes-topics-services.md) - Fundamental concepts
2. [Practical Implementation Patterns](./practical-examples.md) - Applied concepts
3. [Advanced Patterns](./advanced-patterns.md) - Advanced features and considerations