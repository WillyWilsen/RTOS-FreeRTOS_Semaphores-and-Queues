import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Zap,
  Lock,
  Layers,
} from "lucide-react";

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      title: "RTOS & FreeRTOS on ESP32",
      subtitle:
        "Real-Time Operating Systems with Focus on Semaphores and Queues",
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          <Cpu className="w-32 h-32 text-blue-500" />
          <h1 className="text-6xl font-bold text-gray-800">RTOS & FreeRTOS</h1>
          <h2 className="text-3xl text-gray-600">on ESP32</h2>
          <p className="text-xl text-gray-500 mt-8">
            Deep Dive into Semaphores & Queues
          </p>
        </div>
      ),
    },

    // Slide 2: What is RTOS?
    {
      title: "What is an RTOS?",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">
              Real-Time Operating System
            </h3>
            <p className="text-lg text-gray-700">
              An operating system designed to process data as it comes in, with
              deterministic timing guarantees.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-2">Hard Real-Time</h4>
              <p className="text-sm text-gray-700">
                Missing a deadline causes system failure (e.g., airbags, medical
                devices)
              </p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-bold text-yellow-800 mb-2">Soft Real-Time</h4>
              <p className="text-sm text-gray-700">
                Missing deadlines degrades performance but doesn't cause failure
                (e.g., video streaming)
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg mt-6">
            <h4 className="font-bold text-gray-800 mb-3">
              Key Characteristics:
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Deterministic behavior and predictable response times</li>
              <li>• Task scheduling with priorities</li>
              <li>• Minimal interrupt latency</li>
              <li>• Efficient context switching</li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 3: FreeRTOS Overview
    {
      title: "FreeRTOS Overview",
      content: (
        <div className="space-y-6">
          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-purple-800 mb-4">
              What is FreeRTOS?
            </h3>
            <p className="text-lg text-gray-700">
              A popular open-source real-time operating system kernel for
              embedded devices, designed to be small and simple.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-bold text-gray-800 text-lg">Features:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Preemptive or cooperative operation</li>
                <li>• Very small footprint (4-9 KB)</li>
                <li>• Multiple task priorities</li>
                <li>• Queues, semaphores, mutexes</li>
                <li>• Software timers</li>
                <li>• Free and open source</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-gray-800 text-lg">Why FreeRTOS?</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Mature and stable (since 2003)</li>
                <li>• Extensive documentation</li>
                <li>• Large community support</li>
                <li>• Portable across architectures</li>
                <li>• Industry standard</li>
                <li>• MIT licensed</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 4: ESP32 & FreeRTOS
    {
      title: "FreeRTOS on ESP32",
      content: (
        <div className="space-y-6">
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-indigo-800 mb-4">
              ESP32 Architecture
            </h3>
            <p className="text-lg text-gray-700">
              Dual-core Xtensa 32-bit LX6 microprocessor with FreeRTOS natively
              integrated into ESP-IDF.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold text-blue-800 mb-2">Core 0 (PRO_CPU)</h4>
              <p className="text-sm text-gray-700">
                Protocol CPU - Handles WiFi, Bluetooth stacks
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-2">
                Core 1 (APP_CPU)
              </h4>
              <p className="text-sm text-gray-700">
                Application CPU - Runs user applications
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">
              ESP32 FreeRTOS Specifics:
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>
                • <strong>Symmetric Multiprocessing (SMP)</strong>: Tasks can
                run on either core
              </li>
              <li>
                • <strong>Task Affinity</strong>: Pin tasks to specific cores
              </li>
              <li>
                • <strong>Tick Rate</strong>: Configurable (default 100Hz =
                10ms)
              </li>
              <li>
                • <strong>Priority Levels</strong>: 0 (lowest) to 24 (highest),
                idle task = 0
              </li>
              <li>
                • <strong>Memory</strong>: DRAM, IRAM, Flash - important for
                performance
              </li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 5: Task Scheduling
    {
      title: "Task Scheduling in FreeRTOS",
      content: (
        <div className="space-y-6">
          <div className="bg-orange-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-orange-800 mb-4">
              Preemptive Priority-Based Scheduling
            </h3>
            <p className="text-lg text-gray-700">
              The scheduler always runs the highest priority task that is ready
              to run.
            </p>
          </div>

          <div className="bg-white border-2 border-gray-300 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">Task States:</h4>
            <div className="grid grid-cols-4 gap-2">
              <div className="bg-green-100 p-3 rounded text-center">
                <p className="font-bold text-green-800">Running</p>
                <p className="text-xs mt-1">Currently executing</p>
              </div>
              <div className="bg-blue-100 p-3 rounded text-center">
                <p className="font-bold text-blue-800">Ready</p>
                <p className="text-xs mt-1">Ready to run</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded text-center">
                <p className="font-bold text-yellow-800">Blocked</p>
                <p className="text-xs mt-1">Waiting for event</p>
              </div>
              <div className="bg-gray-100 p-3 rounded text-center">
                <p className="font-bold text-gray-800">Suspended</p>
                <p className="text-xs mt-1">Manually paused</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">
              Basic Task Example:
            </h4>
            <pre className="bg-gray-800 text-green-400 p-3 rounded text-sm overflow-x-auto">
              {`void myTask(void *pvParameters) {
    while(1) {
        // Task code here
        printf("Task running\\n");
        vTaskDelay(pdMS_TO_TICKS(1000)); // Delay 1 second
    }
}

// Create task
xTaskCreate(myTask, "MyTask", 2048, NULL, 5, NULL);`}
            </pre>
          </div>
        </div>
      ),
    },

    // Slide 6: Inter-Task Communication
    {
      title: "Inter-Task Communication",
      content: (
        <div className="space-y-6">
          <div className="bg-teal-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-teal-800 mb-4">
              Why Do We Need ITC?
            </h3>
            <p className="text-lg text-gray-700">
              Tasks need to communicate and synchronize with each other safely
              to share data and coordinate actions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-purple-50 p-4 rounded-lg">
              <Layers className="w-12 h-12 text-purple-600 mb-3" />
              <h4 className="font-bold text-purple-800 mb-2">Queues</h4>
              <p className="text-sm text-gray-700">
                Pass data between tasks safely
              </p>
              <p className="text-xs text-gray-600 mt-2">
                Use for: Sensor data, messages, commands
              </p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <Lock className="w-12 h-12 text-red-600 mb-3" />
              <h4 className="font-bold text-red-800 mb-2">Semaphores</h4>
              <p className="text-sm text-gray-700">
                Synchronize tasks and protect resources
              </p>
              <p className="text-xs text-gray-600 mt-2">
                Use for: Synchronization, resource access
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">Other Mechanisms:</h4>
            <ul className="grid grid-cols-2 gap-2 text-gray-700">
              <li>
                • <strong>Mutexes</strong>: Mutual exclusion locks
              </li>
              <li>
                • <strong>Event Groups</strong>: Multiple event flags
              </li>
              <li>
                • <strong>Task Notifications</strong>: Fast, lightweight
                signaling
              </li>
              <li>
                • <strong>Stream Buffers</strong>: Byte streams between tasks
              </li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 7: Semaphores - Introduction
    {
      title: "Semaphores: Introduction",
      content: (
        <div className="space-y-6">
          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-red-800 mb-4">
              What is a Semaphore?
            </h3>
            <p className="text-lg text-gray-700">
              A signaling mechanism used for task synchronization and resource
              management. Think of it as a token or counter that tasks can take
              and give.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold text-blue-800 mb-3">Binary Semaphore</h4>
              <div className="bg-white p-3 rounded mb-2">
                <p className="text-sm font-mono">Value: 0 or 1</p>
              </div>
              <p className="text-sm text-gray-700">
                Like a boolean flag. Used for:
              </p>
              <ul className="text-sm text-gray-700 mt-2 space-y-1">
                <li>• Task synchronization</li>
                <li>• Interrupt to task signaling</li>
                <li>• One-time events</li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-3">
                Counting Semaphore
              </h4>
              <div className="bg-white p-3 rounded mb-2">
                <p className="text-sm font-mono">Value: 0 to N</p>
              </div>
              <p className="text-sm text-gray-700">Has a counter. Used for:</p>
              <ul className="text-sm text-gray-700 mt-2 space-y-1">
                <li>• Resource counting</li>
                <li>• Event counting</li>
                <li>• Rate limiting</li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold text-yellow-800 mb-3">Core Operations:</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-sm text-gray-800">
                  xSemaphoreTake()
                </p>
                <p className="text-xs text-gray-600">
                  Decrements counter, blocks if zero
                </p>
              </div>
              <div>
                <p className="font-mono text-sm text-gray-800">
                  xSemaphoreGive()
                </p>
                <p className="text-xs text-gray-600">
                  Increments counter, unblocks waiting task
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 8: Binary Semaphore Deep Dive
    {
      title: "Binary Semaphore: Deep Dive",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">
              Binary Semaphore Details
            </h3>
            <p className="text-lg text-gray-700">
              Perfect for synchronizing tasks or signaling from ISRs to tasks.
            </p>
          </div>

          <div className="bg-white border-2 border-blue-300 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">
              Common Use Case: ISR to Task Communication
            </h4>
            <pre className="bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
              {`SemaphoreHandle_t xSemaphore = NULL;

// Create binary semaphore
xSemaphore = xSemaphoreCreateBinary();

// ISR: Button press detected
void IRAM_ATTR buttonISR() {
    BaseType_t xHigherPriorityTaskWoken = pdFALSE;
    xSemaphoreGiveFromISR(xSemaphore, &xHigherPriorityTaskWoken);
    if(xHigherPriorityTaskWoken) {
        portYIELD_FROM_ISR();
    }
}

// Task: Wait for button press
void buttonTask(void *pvParameters) {
    while(1) {
        if(xSemaphoreTake(xSemaphore, portMAX_DELAY) == pdTRUE) {
            printf("Button pressed!\\n");
            // Handle button press
        }
    }
}`}
            </pre>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-3 rounded">
              <h5 className="font-bold text-green-800 text-sm mb-2">
                Advantages:
              </h5>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• Fast ISR execution</li>
                <li>• Deferred processing in task</li>
                <li>• Clean separation of concerns</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-3 rounded">
              <h5 className="font-bold text-yellow-800 text-sm mb-2">
                Key Points:
              </h5>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• Use FromISR() versions in ISR</li>
                <li>• Can't be "given" more than once</li>
                <li>• Lightweight and fast</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 9: Counting Semaphore Deep Dive
    {
      title: "Counting Semaphore: Deep Dive",
      content: (
        <div className="space-y-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-green-800 mb-4">
              Counting Semaphore Details
            </h3>
            <p className="text-lg text-gray-700">
              Manages multiple instances of a resource or counts events.
            </p>
          </div>

          <div className="bg-white border-2 border-green-300 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">
              Use Case: Managing Limited Resources
            </h4>
            <pre className="bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
              {`SemaphoreHandle_t xCountingSem = NULL;

// Create counting semaphore with max count 3, initial count 3
xCountingSem = xSemaphoreCreateCounting(3, 3);

// Task: Access shared resource pool
void resourceTask(void *pvParameters) {
    while(1) {
        // Try to acquire resource (timeout 100ms)
        if(xSemaphoreTake(xCountingSem, pdMS_TO_TICKS(100)) == pdTRUE) {
            printf("Resource acquired\\n");
            
            // Use resource (e.g., SPI bus, buffer slot)
            performWork();
            
            // Release resource
            xSemaphoreGive(xCountingSem);
            printf("Resource released\\n");
        } else {
            printf("All resources busy\\n");
        }
        vTaskDelay(pdMS_TO_TICKS(500));
    }
}`}
            </pre>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-3 rounded">
              <h5 className="font-bold text-blue-800 text-sm mb-2">
                Perfect For:
              </h5>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• Connection pools</li>
                <li>• Buffer management</li>
                <li>• Peripheral access limits</li>
                <li>• Parking lot analogy</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-3 rounded">
              <h5 className="font-bold text-purple-800 text-sm mb-2">
                Important:
              </h5>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• Initial count = available resources</li>
                <li>• Max count sets upper limit</li>
                <li>• Can count events/occurrences</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 10: Mutex vs Semaphore
    {
      title: "Mutex vs Binary Semaphore",
      content: (
        <div className="space-y-6">
          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-purple-800 mb-4">
              Understanding the Difference
            </h3>
            <p className="text-lg text-gray-700">
              While similar, mutexes and binary semaphores serve different
              purposes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-300">
              <h4 className="font-bold text-blue-800 mb-3 text-lg">
                Mutex (Mutual Exclusion)
              </h4>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="bg-white p-2 rounded">
                  <strong>Purpose:</strong> Protect shared resources
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Ownership:</strong> Task that takes MUST give
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Priority:</strong> Priority inheritance supported
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Use when:</strong> Protecting critical sections
                </div>
              </div>
              <pre className="bg-gray-800 text-green-400 p-2 rounded text-xs mt-3 overflow-x-auto">
                {`xSemaphoreTake(mutex, wait);
// Critical section
accessSharedResource();
xSemaphoreGive(mutex);`}
              </pre>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-300">
              <h4 className="font-bold text-green-800 mb-3 text-lg">
                Binary Semaphore
              </h4>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="bg-white p-2 rounded">
                  <strong>Purpose:</strong> Signal events/synchronization
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Ownership:</strong> No ownership concept
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Priority:</strong> No priority inheritance
                </div>
                <div className="bg-white p-2 rounded">
                  <strong>Use when:</strong> Signaling between tasks/ISR
                </div>
              </div>
              <pre className="bg-gray-800 text-green-400 p-2 rounded text-xs mt-3 overflow-x-auto">
                {`// Task A waits
xSemaphoreTake(sem, wait);

// Task B/ISR signals
xSemaphoreGive(sem);`}
              </pre>
            </div>
          </div>

          <div className="bg-red-50 p-3 rounded-lg">
            <p className="text-sm text-red-800">
              <strong>Key Rule:</strong> Use mutex for resource protection,
              binary semaphore for signaling!
            </p>
          </div>
        </div>
      ),
    },

    // Slide 11: Queues - Introduction
    {
      title: "Queues: Introduction",
      content: (
        <div className="space-y-6">
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-indigo-800 mb-4">
              What is a Queue?
            </h3>
            <p className="text-lg text-gray-700">
              A FIFO (First In, First Out) buffer that allows tasks to pass data
              safely without risking data corruption.
            </p>
          </div>

          <div className="bg-white border-2 border-indigo-300 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">
              Queue Visualization
            </h4>
            <div className="flex items-center justify-center space-x-2">
              <div className="text-sm font-bold">SEND →</div>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-16 h-16 bg-blue-200 border-2 border-blue-400 rounded flex items-center justify-center font-bold"
                  >
                    {i <= 3 ? `D${i}` : ""}
                  </div>
                ))}
              </div>
              <div className="text-sm font-bold">→ RECEIVE</div>
            </div>
            <p className="text-center text-sm text-gray-600 mt-3">
              Data flows from send end to receive end
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-3">Key Features:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  • <strong>Thread-safe</strong>: Multiple tasks can access
                </li>
                <li>
                  • <strong>Blocking</strong>: Tasks wait when full/empty
                </li>
                <li>
                  • <strong>Copy semantics</strong>: Data is copied in/out
                </li>
                <li>
                  • <strong>Fixed size items</strong>: All items same size
                </li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-bold text-yellow-800 mb-3">Common Uses:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Sensor data buffering</li>
                <li>• Command/message passing</li>
                <li>• Event logging</li>
                <li>• Inter-task communication</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 12: Queue Operations
    {
      title: "Queue Operations",
      content: (
        <div className="space-y-6">
          <div className="bg-teal-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-teal-800 mb-4">
              Creating and Using Queues
            </h3>
          </div>

          <div className="bg-white border-2 border-gray-300 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">
              Basic Queue Example
            </h4>
            <pre className="bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
              {`// Define data structure
typedef struct {
    int sensorId;
    float temperature;
    uint32_t timestamp;
} SensorData_t;

// Create queue handle
QueueHandle_t xSensorQueue = NULL;

// Create queue: 10 items, each sizeof(SensorData_t)
xSensorQueue = xQueueCreate(10, sizeof(SensorData_t));

// Sender task
void sensorTask(void *pvParameters) {
    SensorData_t data;
    while(1) {
        data.sensorId = 1;
        data.temperature = readTemperature();
        data.timestamp = xTaskGetTickCount();
        
        // Send to queue (wait 100ms if full)
        if(xQueueSend(xSensorQueue, &data, pdMS_TO_TICKS(100)) != pdTRUE) {
            printf("Queue full!\\n");
        }
        vTaskDelay(pdMS_TO_TICKS(1000));
    }
}

// Receiver task
void processorTask(void *pvParameters) {
    SensorData_t receivedData;
    while(1) {
        // Wait for data (block indefinitely)
        if(xQueueReceive(xSensorQueue, &receivedData, portMAX_DELAY) == pdTRUE) {
            printf("Sensor %d: %.2f°C at %lu\\n", 
                   receivedData.sensorId, 
                   receivedData.temperature,
                   receivedData.timestamp);
        }
    }
}`}
            </pre>
          </div>
        </div>
      ),
    },

    // Slide 13: Queue Advanced Features
    {
      title: "Queue: Advanced Features",
      content: (
        <div className="space-y-6">
          <div className="bg-orange-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-orange-800 mb-4">
              Advanced Queue Operations
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold text-blue-800 mb-3">Send Options</h4>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-2 rounded">
                  <strong className="text-blue-700">xQueueSend()</strong>
                  <p className="text-xs text-gray-600">Send to back of queue</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <strong className="text-blue-700">xQueueSendToFront()</strong>
                  <p className="text-xs text-gray-600">
                    Send to front (priority)
                  </p>
                </div>
                <div className="bg-white p-2 rounded">
                  <strong className="text-blue-700">xQueueOverwrite()</strong>
                  <p className="text-xs text-gray-600">
                    Overwrite if full (queue size 1)
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-3">Receive Options</h4>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-2 rounded">
                  <strong className="text-green-700">xQueueReceive()</strong>
                  <p className="text-xs text-gray-600">
                    Remove item from queue
                  </p>
                </div>
                <div className="bg-white p-2 rounded">
                  <strong className="text-green-700">xQueuePeek()</strong>
                  <p className="text-xs text-gray-600">Read without removing</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <strong className="text-green-700">
                    uxQueueMessagesWaiting()
                  </strong>
                  <p className="text-xs text-gray-600">Check number of items</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-orange-300 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">ISR-Safe Versions</h4>
            <pre className="bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
              {`// In ISR: Use FromISR versions
void IRAM_ATTR dataISR() {
    BaseType_t xHigherPriorityTaskWoken = pdFALSE;
    uint32_t data = readHardwareRegister();
    
    xQueueSendFromISR(xQueue, &data, &xHigherPriorityTaskWoken);
    
    if(xHigherPriorityTaskWoken) {
        portYIELD_FROM_ISR(); // Force context switch
    }
}`}
            </pre>
          </div>

          <div className="bg-purple-50 p-3 rounded-lg">
            <h5 className="font-bold text-purple-800 text-sm mb-2">
              Performance Tips:
            </h5>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>
                • Use pointers for large data structures (pass pointer, not
                entire struct)
              </li>
              <li>
                • Choose appropriate queue length (memory vs responsiveness)
              </li>
              <li>• Consider queue sets for monitoring multiple queues</li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 14: Queue vs Semaphore
    {
      title: "When to Use: Queue vs Semaphore",
      content: (
        <div className="space-y-6">
          <div className="bg-pink-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-pink-800 mb-4">
              Choosing the Right Mechanism
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-indigo-50 p-4 rounded-lg border-2 border-indigo-400">
              <h4 className="font-bold text-indigo-800 mb-3 text-lg flex items-center">
                <Layers className="w-6 h-6 mr-2" />
                Use Queues When:
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="bg-white p-2 rounded">
                  ✓ Passing data between tasks
                </li>
                <li className="bg-white p-2 rounded">
                  ✓ Need to buffer multiple items
                </li>
                <li className="bg-white p-2 rounded">
                  ✓ Data has complex structure
                </li>
                <li className="bg-white p-2 rounded">✓ Order matters (FIFO)</li>
                <li className="bg-white p-2 rounded">
                  ✓ Producer-consumer patterns
                </li>
              </ul>
              <div className="mt-3 bg-indigo-100 p-2 rounded text-xs">
                <strong>Example:</strong> Sensor readings, command messages, log
                entries
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded-lg border-2 border-red-400">
              <h4 className="font-bold text-red-800 mb-3 text-lg flex items-center">
                <Lock className="w-6 h-6 mr-2" />
                Use Semaphores When:
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="bg-white p-2 rounded">
                  ✓ Synchronizing tasks or ISR
                </li>
                <li className="bg-white p-2 rounded">
                  ✓ Signaling events (no data)
                </li>
                <li className="bg-white p-2 rounded">
                  ✓ Protecting resources (mutex)
                </li>
                <li className="bg-white p-2 rounded">
                  ✓ Counting resources available
                </li>
                <li className="bg-white p-2 rounded">
                  ✓ Need lightweight mechanism
                </li>
              </ul>
              <div className="mt-3 bg-red-100 p-2 rounded text-xs">
                <strong>Example:</strong> Button press signal, resource locks,
                event flags
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <h5 className="font-bold text-yellow-800 mb-2">
              Quick Decision Tree:
            </h5>
            <div className="text-sm text-gray-700 space-y-1">
              <p>
                → Need to pass data? <strong>Use Queue</strong>
              </p>
              <p>
                → Just signaling an event? <strong>Use Binary Semaphore</strong>
              </p>
              <p>
                → Protecting shared resource? <strong>Use Mutex</strong>
              </p>
              <p>
                → Managing multiple resources?{" "}
                <strong>Use Counting Semaphore</strong>
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 15: Real-World Example
    {
      title: "Real-World Example: IoT Sensor System",
      content: (
        <div className="space-y-6">
          <div className="bg-cyan-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-cyan-800 mb-4">
              Complete System Design
            </h3>
            <p className="text-lg text-gray-700">
              Temperature monitoring system with multiple sensors, data
              processing, and WiFi transmission.
            </p>
          </div>

          <div className="bg-white border-2 border-gray-300 p-4 rounded-lg">
            <h4 className="font-bold text-gray-800 mb-3">
              System Architecture
            </h4>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="bg-blue-100 p-3 rounded text-center">
                <p className="font-bold text-blue-800">Sensor Tasks</p>
                <p className="text-gray-600 mt-1">Read sensors</p>
                <p className="text-gray-500">→ Queue →</p>
              </div>
              <div className="bg-green-100 p-3 rounded text-center">
                <p className="font-bold text-green-800">Processing Task</p>
                <p className="text-gray-600 mt-1">Filter & analyze</p>
                <p className="text-gray-500">→ Queue →</p>
              </div>
              <div className="bg-purple-100 p-3 rounded text-center">
                <p className="font-bold text-purple-800">WiFi Task</p>
                <p className="text-gray-600 mt-1">Send to cloud</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-cyan-300 p-4 rounded-lg">
            <pre className="bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
              {`// Data structures
typedef struct {
    uint8_t sensorId;
    float value;
    uint32_t timestamp;
} RawData_t;

typedef struct {
    float avgValue;
    float minValue;
    float maxValue;
} ProcessedData_t;

// Queues and semaphores
QueueHandle_t xRawDataQueue;
QueueHandle_t xProcessedDataQueue;
SemaphoreHandle_t xWiFiMutex;
SemaphoreHandle_t xDataReadySemaphore;

void app_main() {
    // Create queues
    xRawDataQueue = xQueueCreate(20, sizeof(RawData_t));
    xProcessedDataQueue = xQueueCreate(10, sizeof(ProcessedData_t));
    
    // Create semaphores
    xWiFiMutex = xSemaphoreCreateMutex();
    xDataReadySemaphore = xSemaphoreCreateBinary();
    
    // Create tasks
    xTaskCreate(sensorTask1, "Sensor1", 2048, (void*)1, 5, NULL);
    xTaskCreate(sensorTask2, "Sensor2", 2048, (void*)2, 5, NULL);
    xTaskCreate(processingTask, "Process", 4096, NULL, 6, NULL);
    xTaskCreate(wifiTask, "WiFi", 4096, NULL, 4, NULL);
}

// Sensor task (multiple instances)
void sensorTask(void *pvParameters) {
    uint8_t sensorId = (uint8_t)pvParameters;
    RawData_t data;
    
    while(1) {
        data.sensorId = sensorId;
        data.value = readSensor(sensorId);
        data.timestamp = xTaskGetTickCount();
        
        xQueueSend(xRawDataQueue, &data, pdMS_TO_TICKS(100));
        vTaskDelay(pdMS_TO_TICKS(5000)); // Read every 5 seconds
    }
}

// Processing task
void processingTask(void *pvParameters) {
    RawData_t rawData;
    ProcessedData_t processed;
    float buffer[10];
    uint8_t bufferIndex = 0;
    
    while(1) {
        if(xQueueReceive(xRawDataQueue, &rawData, portMAX_DELAY) == pdTRUE) {
            // Add to buffer
            buffer[bufferIndex++] = rawData.value;
            
            if(bufferIndex >= 10) {
                // Calculate statistics
                processed.avgValue = calculateAverage(buffer, 10);
                processed.minValue = findMin(buffer, 10);
                processed.maxValue = findMax(buffer, 10);
                
                // Send to WiFi queue
                xQueueSend(xProcessedDataQueue, &processed, 0);
                
                // Signal data ready
                xSemaphoreGive(xDataReadySemaphore);
                
                bufferIndex = 0;
            }
        }
    }
}

// WiFi task
void wifiTask(void *pvParameters) {
    ProcessedData_t data;
    
    while(1) {
        // Wait for data ready signal
        if(xSemaphoreTake(xDataReadySemaphore, portMAX_DELAY) == pdTRUE) {
            if(xQueueReceive(xProcessedDataQueue, &data, 0) == pdTRUE) {
                // Protect WiFi access with mutex
                if(xSemaphoreTake(xWiFiMutex, portMAX_DELAY) == pdTRUE) {
                    sendToCloud(&data);
                    xSemaphoreGive(xWiFiMutex);
                }
            }
        }
    }
}`}
            </pre>
          </div>
        </div>
      ),
    },

    // Slide 16: Common Pitfalls
    {
      title: "Common Pitfalls and Best Practices",
      content: (
        <div className="space-y-6">
          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-red-800 mb-4">
              ⚠ Common Mistakes to Avoid
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-red-700 mb-3">❌ Don't Do This:</h4>
              <div className="space-y-3">
                <div className="bg-red-50 p-3 rounded border border-red-300">
                  <p className="font-bold text-sm text-red-800">Deadlock</p>
                  <pre className="text-xs bg-gray-800 text-red-400 mt-2 p-2 rounded">
                    {`// Task A
xSemaphoreTake(mutex1);
xSemaphoreTake(mutex2);

// Task B
xSemaphoreTake(mutex2); // Deadlock!
xSemaphoreTake(mutex1);`}
                  </pre>
                </div>

                <div className="bg-red-50 p-3 rounded border border-red-300">
                  <p className="font-bold text-sm text-red-800">
                    Priority Inversion
                  </p>
                  <p className="text-xs text-gray-700 mt-1">
                    Low priority task holds mutex, blocking high priority task
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    Solution: Use mutex, not binary semaphore
                  </p>
                </div>

                <div className="bg-red-50 p-3 rounded border border-red-300">
                  <p className="font-bold text-sm text-red-800">
                    Wrong ISR Function
                  </p>
                  <pre className="text-xs bg-gray-800 text-red-400 mt-2 p-2 rounded">
                    {`// Wrong in ISR!
xQueueSend(queue, &data, 100);

// Correct
xQueueSendFromISR(queue, 
  &data, &woken);`}
                  </pre>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-green-700 mb-3">
                ✅ Best Practices:
              </h4>
              <div className="space-y-3">
                <div className="bg-green-50 p-3 rounded border border-green-300">
                  <p className="font-bold text-sm text-green-800">
                    Always Check Return Values
                  </p>
                  <pre className="text-xs bg-gray-800 text-green-400 mt-2 p-2 rounded">
                    {`if(xQueueSend(...) != pdTRUE) {
    // Handle error
    ESP_LOGE(TAG, "Queue full");
}`}
                  </pre>
                </div>

                <div className="bg-green-50 p-3 rounded border border-green-300">
                  <p className="font-bold text-sm text-green-800">
                    Use Timeouts
                  </p>
                  <pre className="text-xs bg-gray-800 text-green-400 mt-2 p-2 rounded">
                    {`// Don't block forever in most cases
xSemaphoreTake(sem, 
  pdMS_TO_TICKS(1000));`}
                  </pre>
                </div>

                <div className="bg-green-50 p-3 rounded border border-green-300">
                  <p className="font-bold text-sm text-green-800">
                    Minimize Critical Sections
                  </p>
                  <p className="text-xs text-gray-700 mt-1">
                    Hold locks for shortest time possible
                  </p>
                </div>

                <div className="bg-green-50 p-3 rounded border border-green-300">
                  <p className="font-bold text-sm text-green-800">
                    Memory Management
                  </p>
                  <p className="text-xs text-gray-700 mt-1">
                    Be aware of stack sizes and heap fragmentation
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <h5 className="font-bold text-yellow-800 mb-2">
              ⚡ Performance Tips:
            </h5>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>
                • Use task notifications for simple signaling (faster than
                semaphores)
              </li>
              <li>• Pin time-critical tasks to specific cores</li>
              <li>• Monitor stack usage with uxTaskGetStackHighWaterMark()</li>
              <li>• Use portYIELD() to force context switch when needed</li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 17: Debugging Tools
    {
      title: "Debugging and Monitoring",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">
              Tools for RTOS Debugging
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white border-2 border-blue-300 p-4 rounded-lg">
              <h4 className="font-bold text-blue-800 mb-3">
                ESP-IDF Built-in Tools
              </h4>
              <pre className="bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
                {`// Task statistics
char statsBuffer[1024];
vTaskList(statsBuffer);
printf("%s\\n", statsBuffer);

// Runtime statistics
vTaskGetRunTimeStats(statsBuffer);
printf("%s\\n", statsBuffer);

// Stack high water mark
UBaseType_t stackLeft = 
  uxTaskGetStackHighWaterMark(NULL);
printf("Stack remaining: %u\\n", 
  stackLeft);

// Heap info
printf("Free heap: %u\\n", 
  esp_get_free_heap_size());`}
              </pre>
            </div>

            <div className="bg-white border-2 border-green-300 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-3">
                Configuration Options
              </h4>
              <div className="space-y-2 text-sm">
                <div className="bg-green-50 p-2 rounded">
                  <strong>menuconfig</strong>
                  <p className="text-xs text-gray-600">
                    Component config → FreeRTOS
                  </p>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <strong>Enable trace facility</strong>
                  <p className="text-xs text-gray-600">
                    For vTaskList() support
                  </p>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <strong>Generate run time stats</strong>
                  <p className="text-xs text-gray-600">
                    For CPU usage tracking
                  </p>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <strong>Stack overflow checking</strong>
                  <p className="text-xs text-gray-600">
                    Detect stack corruption
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold text-purple-800 mb-3">
              Debugging Checklist:
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="font-bold text-purple-700 mb-2">Queue Issues:</p>
                <ul className="space-y-1 text-gray-700 text-xs">
                  <li>□ Check uxQueueMessagesWaiting()</li>
                  <li>□ Verify queue was created successfully</li>
                  <li>□ Confirm item size matches struct</li>
                  <li>□ Check for queue overflow</li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-purple-700 mb-2">
                  Semaphore Issues:
                </p>
                <ul className="space-y-1 text-gray-700 text-xs">
                  <li>□ Verify creation returned valid handle</li>
                  <li>□ Check for mismatched take/give</li>
                  <li>□ Ensure using FromISR in interrupts</li>
                  <li>□ Watch for priority inversion</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-3 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>💡 Pro Tip:</strong> Use ESP-IDF's SystemView for visual
              task analysis and timing diagrams!
            </p>
          </div>
        </div>
      ),
    },

    // Slide 18: Summary
    {
      title: "Summary",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Key Takeaways
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white border-2 border-blue-300 p-4 rounded-lg">
              <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                <Lock className="w-5 h-5 mr-2" />
                Semaphores
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  ✓ <strong>Binary</strong>: Signaling and synchronization
                </li>
                <li>
                  ✓ <strong>Counting</strong>: Resource management
                </li>
                <li>
                  ✓ <strong>Mutex</strong>: Protect critical sections
                </li>
                <li>✓ Perfect for ISR-to-task communication</li>
                <li>✓ Lightweight and fast</li>
              </ul>
            </div>

            <div className="bg-white border-2 border-green-300 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-3 flex items-center">
                <Layers className="w-5 h-5 mr-2" />
                Queues
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  ✓ <strong>FIFO</strong> data passing between tasks
                </li>
                <li>✓ Thread-safe with blocking support</li>
                <li>✓ Buffer multiple messages</li>
                <li>✓ Copy semantics ensure data integrity</li>
                <li>✓ Essential for producer-consumer patterns</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg">
            <h4 className="font-bold text-orange-800 mb-3">
              ESP32 + FreeRTOS = Powerful Combination
            </h4>
            <div className="grid grid-cols-3 gap-3 text-sm text-gray-700">
              <div className="bg-white p-3 rounded">
                <Zap className="w-6 h-6 text-yellow-500 mb-1" />
                <p className="font-bold">Dual-core</p>
                <p className="text-xs">Parallel processing</p>
              </div>
              <div className="bg-white p-3 rounded">
                <Cpu className="w-6 h-6 text-blue-500 mb-1" />
                <p className="font-bold">Real-time</p>
                <p className="text-xs">Deterministic behavior</p>
              </div>
              <div className="bg-white p-3 rounded">
                <Layers className="w-6 h-6 text-green-500 mb-1" />
                <p className="font-bold">Scalable</p>
                <p className="text-xs">Multiple tasks & ITC</p>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 p-4 rounded-lg">
            <h4 className="font-bold text-indigo-800 mb-2">Remember:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>→ Choose the right mechanism for your use case</li>
              <li>→ Always check return values and handle errors</li>
              <li>→ Use timeouts to prevent deadlocks</li>
              <li>→ Monitor stack usage and system resources</li>
              <li>→ Profile and optimize critical tasks</li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 19: Resources
    {
      title: "Resources & Next Steps",
      content: (
        <div className="space-y-6">
          <div className="bg-teal-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-teal-800 mb-4">
              Learning Resources
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold text-blue-800 mb-3">📚 Documentation</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  • <strong>FreeRTOS.org</strong> - Official documentation
                </li>
                <li>
                  • <strong>ESP-IDF Programming Guide</strong> - FreeRTOS API
                </li>
                <li>
                  • <strong>Mastering the FreeRTOS Real Time Kernel</strong>{" "}
                  (book)
                </li>
                <li>• ESP32 Technical Reference Manual</li>
              </ul>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-3">
                🛠 Tools & Examples
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• ESP-IDF examples/system/freertos/</li>
                <li>• SystemView for task visualization</li>
                <li>• ESP32 Forum (esp32.com)</li>
                <li>• GitHub: espressif/esp-idf</li>
              </ul>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-bold text-purple-800 mb-3">
              🚀 Next Steps - Practice Projects
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm text-gray-700">
              <div className="bg-white p-3 rounded">
                <p className="font-bold text-purple-700">Beginner</p>
                <p className="text-xs mt-1">• LED blink with multiple tasks</p>
                <p className="text-xs">• Button debounce with semaphore</p>
                <p className="text-xs">• Serial message queue</p>
              </div>
              <div className="bg-white p-3 rounded">
                <p className="font-bold text-purple-700">Intermediate</p>
                <p className="text-xs mt-1">• Multi-sensor data logger</p>
                <p className="text-xs">• WiFi + MQTT task coordination</p>
                <p className="text-xs">• Real-time data processing pipeline</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg">
            <h4 className="font-bold text-orange-800 mb-3">
              💡 Advanced Topics to Explore
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
              <li>• Task notifications</li>
              <li>• Event groups</li>
              <li>• Stream buffers</li>
              <li>• Software timers</li>
              <li>• Co-routines</li>
              <li>• Memory management schemes</li>
            </ul>
          </div>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-lg">
        <h2 className="text-2xl font-bold">RTOS & FreeRTOS on ESP32</h2>
        <p className="text-sm opacity-90">Focus on Semaphores and Queues</p>
      </div>

      {/* Slide Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-2xl p-8 min-h-full">
          {slides[currentSlide].content}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="bg-white border-t border-gray-300 p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              currentSlide === 0
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          {/* Slide Indicator */}
          <div className="flex items-center space-x-4">
            <span className="text-lg font-semibold text-gray-700">
              {currentSlide + 1} / {slides.length}
            </span>
            <div className="flex space-x-1">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? "bg-blue-600 w-8"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              currentSlide === slides.length - 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg"
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;

