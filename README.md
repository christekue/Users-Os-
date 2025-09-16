# Users-Os

A user-focused operating system project.

## Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage](#usage)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

## Overview

Users-Os is designed to provide an intuitive and user-friendly operating system experience. This project aims to create a modern, accessible OS that prioritizes user experience and ease of use.

## Prerequisites

Before installing Users-Os, ensure your system meets the following requirements:

### System Requirements
- **RAM**: Minimum 4GB, Recommended 8GB or more
- **Storage**: At least 20GB of free disk space
- **Processor**: 64-bit processor (x86_64 or ARM64)
- **Boot**: UEFI or Legacy BIOS support

### Development Requirements
If you're planning to build from source or contribute to development:
- **Git**: Version 2.20 or later
- **Build tools**: GCC/Clang compiler toolchain
- **Make**: GNU Make or compatible build system
- **Python**: Version 3.8 or later (for build scripts)

## Installation

### Method 1: Pre-built Images (Recommended)

1. **Download the latest release**
   ```bash
   # Download from GitHub releases
   wget https://github.com/your-username/Users-Os/releases/latest/download/users-os-latest.iso
   ```

2. **Create bootable media**
   
   **For USB drives (Linux/macOS):**
   ```bash
   # Replace /dev/sdX with your USB device
   sudo dd if=users-os-latest.iso of=/dev/sdX bs=4M status=progress
   sudo sync
   ```
   
   **For USB drives (Windows):**
   - Use tools like Rufus, Etcher, or similar
   - Select the downloaded ISO file
   - Choose your USB device
   - Write the image

3. **Boot from USB**
   - Restart your computer
   - Enter BIOS/UEFI settings (usually F2, F12, or Del during startup)
   - Set USB as the first boot device
   - Save and restart

4. **Follow the installation wizard**
   - Select your language and keyboard layout
   - Choose installation type (alongside existing OS or replace)
   - Configure user account and password
   - Wait for installation to complete
   - Restart when prompted

### Method 2: Build from Source

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Users-Os.git
   cd Users-Os
   ```

2. **Install build dependencies**
   
   **Ubuntu/Debian:**
   ```bash
   sudo apt update
   sudo apt install build-essential git python3 python3-pip
   ```
   
   **Fedora/RHEL:**
   ```bash
   sudo dnf groupinstall "Development Tools"
   sudo dnf install git python3 python3-pip
   ```
   
   **Arch Linux:**
   ```bash
   sudo pacman -S base-devel git python
   ```

3. **Configure build environment**
   ```bash
   # Install Python dependencies
   pip3 install -r requirements.txt
   
   # Initialize build environment
   make init
   ```

4. **Build the system**
   ```bash
   # Full build (this may take several hours)
   make all
   
   # Or build specific components
   make kernel
   make userland
   make iso
   ```

5. **Test in virtual machine (optional)**
   ```bash
   # Install QEMU if not already installed
   sudo apt install qemu-system-x86-64  # Ubuntu/Debian
   
   # Run in VM
   make test-vm
   ```

### Method 3: Docker Development Environment

For development and testing without affecting your host system:

1. **Install Docker**
   - Follow instructions at https://docs.docker.com/get-docker/

2. **Build development container**
   ```bash
   git clone https://github.com/your-username/Users-Os.git
   cd Users-Os
   docker build -t users-os-dev .
   ```

3. **Run development environment**
   ```bash
   docker run -it --privileged users-os-dev
   ```

## Quick Start

### First Boot

1. **Initial Setup**
   - Select your timezone and language preferences
   - Connect to Wi-Fi or configure network settings
   - Create your user account
   - Choose privacy and update settings

2. **Essential Applications**
   - Web browser is pre-installed
   - Software center for installing additional applications
   - Terminal for command-line access
   - File manager for organizing documents

### Basic Commands

```bash
# Update the system
sudo users-os update

# Install new software
users-os install <package-name>

# Check system information
users-os info

# Access help
users-os help
```

## Usage

### Desktop Environment

Users-Os comes with a custom desktop environment designed for simplicity:

- **Application Menu**: Click the Users-Os logo in the top-left corner
- **Task Bar**: Located at the bottom, shows running applications
- **System Settings**: Accessible through the gear icon in the top-right
- **File Manager**: Double-click the folder icon on the desktop

### Package Management

```bash
# Search for packages
users-os search <keyword>

# Install packages
users-os install <package-name>

# Remove packages
users-os remove <package-name>

# Update all packages
users-os update

# List installed packages
users-os list
```

### System Configuration

```bash
# Configure network
sudo users-os config network

# Manage users
sudo users-os config users

# System settings
users-os settings
```

## Development

### Setting up Development Environment

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/Users-Os.git
   cd Users-Os
   ```

2. **Install development tools**
   ```bash
   make dev-setup
   ```

3. **Run tests**
   ```bash
   make test
   ```

### Building Components

```bash
# Build kernel
make kernel

# Build system libraries
make libs

# Build user applications
make apps

# Create installation image
make iso
```

### Debugging

```bash
# Run with debug symbols
make debug

# Run in QEMU with GDB support
make debug-vm

# View system logs
users-os logs
```

## Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Quick Contribution Steps

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Run tests: `make test`
5. Commit your changes: `git commit -am 'Add new feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## Troubleshooting

### Common Issues

**Boot Issues:**
- Ensure Secure Boot is disabled in BIOS/UEFI
- Try different USB ports or USB drives
- Verify the ISO download integrity

**Installation Issues:**
- Check available disk space (minimum 20GB)
- Ensure target drive is not corrupted
- Try installation in safe mode

**Performance Issues:**
- Check system requirements
- Close unnecessary applications
- Consider increasing virtual memory

### Getting Help

- **Documentation**: Check our [Wiki](https://github.com/your-username/Users-Os/wiki)
- **Issues**: Report bugs on [GitHub Issues](https://github.com/your-username/Users-Os/issues)
- **Community**: Join our [Discord server](https://discord.gg/users-os)
- **Email**: Contact us at support@users-os.org

## License

This project is licensed under the [MIT License](LICENSE) - see the LICENSE file for details.

## Acknowledgments

- Thanks to all contributors who have helped build Users-Os
- Special thanks to the open-source community for inspiration and tools
- Built with ❤️ for users who deserve better computing experiences
