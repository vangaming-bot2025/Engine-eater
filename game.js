class EngineEaterGame {
    constructor() {
        this.width = 500;
        this.height = 600;
        
        // Game metrics
        this.metrics = {
            frameRateStability: 1,
            textureResolution: 1,
            codeFragments: 0,
        };
        
        // Metric growth rates
        this.metricRates = {
            frameRateStability: 0.05,
            textureResolution: 0.09,
        };
        
        // Maximum values for metrics
        this.metricMax = {
            frameRateStability: 100,
            textureResolution: 100,
        };
        
        // Achievement definitions
        this.achievements = [
            { name: 'First Error', description: 'Collect your first error message', unlocked: false, condition: () => this.metrics.codeFragments >= 1 },
            { name: 'Fragment Collector', description: 'Collect 100 code fragments', unlocked: false, condition: () => this.metrics.codeFragments >= 100 },
            { name: 'Lucky Strike', description: 'Find a lucky error', unlocked: false, condition: () => this.luckyErrorsFound >= 1 },
            { name: 'Mega Jackpot', description: 'Find a super lucky mega jackpot', unlocked: false, condition: () => this.megaJackpotsFound >= 1 },
            { name: 'Upgrade Novice', description: 'Purchase your first upgrade', unlocked: false, condition: () => this.upgradesPurchased >= 1 },
            { name: 'Tech Enthusiast', description: 'Purchase 10 upgrades', unlocked: false, condition: () => this.upgradesPurchased >= 10 },
            { name: 'System Master', description: 'Purchase 25 upgrades', unlocked: false, condition: () => this.upgradesPurchased >= 25 },
            { name: 'Fragment Hoarder', description: 'Collect 1,000 code fragments', unlocked: false, condition: () => this.metrics.codeFragments >= 1000 },
            { name: 'Fragment Millionaire', description: 'Collect 10,000 code fragments', unlocked: false, condition: () => this.metrics.codeFragments >= 10000 },
            { name: 'Auto Pilot', description: 'Purchase the Auto Error Collector', unlocked: false, condition: () => this.autoCollector },
            { name: 'Lucky Hunter', description: 'Find 10 lucky errors', unlocked: false, condition: () => this.luckyErrorsFound >= 10 },
            { name: 'Jackpot King', description: 'Find 5 mega jackpots', unlocked: false, condition: () => this.megaJackpotsFound >= 5 },
            { name: 'Visual Master', description: 'Reach 100% visual fidelity', unlocked: false, condition: () => this.visualFidelity >= 100 },
            { name: 'Error Destroyer', description: 'Collect 500 errors total', unlocked: false, condition: () => this.totalErrorsCollected >= 500 },
            { name: 'Ultimate Collector', description: 'Collect 100,000 code fragments', unlocked: false, condition: () => this.metrics.codeFragments >= 100000 }
        ];

        // Achievement tracking
        this.luckyErrorsFound = 0;
        this.megaJackpotsFound = 0;
        this.upgradesPurchased = 0;
        this.totalErrorsCollected = 0;

        // Fragment multiplier system
        this.fragmentMultiplier = 1;

        // Story system - Worker/Boss scenario
        this.minigamesCompleted = 0;
        this.storyChapters = [
            {
                id: 'chapter1',
                title: 'First Day on the Job',
                icon: 'fas fa-briefcase',
                unlocked: true,
                content: `TECHFIX SOLUTIONS - EMPLOYEE CHAT
                
[BOSS] Welcome to your first day at TechFix Solutions! You're our new computer repair technician.

[BOSS] Your job is simple - visit houses with computer problems and fix them. You'll earn code fragments for each repair, which you can use to upgrade your tools.

[BOSS] Each house has different problems - some need basic fixes, others require advanced diagnostics. The better your tools, the more fragments you'll earn.

[BOSS] Start by getting familiar with your diagnostic tools and practice with the training modules. I'll send you your first house call assignment soon.

[YOU] Understood, boss. Ready to start fixing computers!

[BOSS] Good attitude! Let's get those computers running smoothly again.`
            },
            {
                id: 'chapter2',
                title: 'First House Call',
                icon: 'fas fa-home',
                unlocked: false,
                requirement: () => this.minigamesCompleted >= 2,
                requirementText: 'Complete 2 training modules',
                content: `TECHFIX SOLUTIONS - EMPLOYEE CHAT
                
[BOSS] Great job on the training! I've got your first real house call.

[BOSS] Address: 1234 Maple Street. Customer says their computer is running slow and has weird error messages popping up. Classic case.

[BOSS] Use your diagnostic tools to identify the problems. Remember - the more thorough your work, the better the customer review and the more fragments you'll earn.

[BOSS] This should be an easy one to start with. Just run through your standard troubleshooting procedures.

[YOU] On my way! Will run full diagnostics and get their system optimized.

[BOSS] That's what I like to hear. Call me if you run into anything unusual.`
            },
            {
                id: 'chapter3',
                title: 'Complicated Case',
                icon: 'fas fa-tools',
                unlocked: false,
                requirement: () => this.minigamesCompleted >= 5,
                requirementText: 'Complete 5 repair jobs',
                content: `TECHFIX SOLUTIONS - EMPLOYEE CHAT
                
[BOSS] You're getting good at this! I've got a trickier case for you.

[BOSS] Customer at 567 Oak Avenue has a gaming computer with serious performance issues. Frame drops, texture glitches, the works.

[BOSS] This one's going to require your advanced diagnostic tools. Make sure you've upgraded your equipment - you'll need pattern recognition and memory analysis tools.

[BOSS] Gaming rigs can be tricky. Each component affects the others, so you'll need to run multiple tests to find all the issues.

[YOU] Sounds challenging! I've been upgrading my tools, so I should be ready.

[BOSS] Excellent. Show them why TechFix Solutions is the best in the business!`
            },
            {
                id: 'chapter4',
                title: 'The Big Contract',
                icon: 'fas fa-building',
                unlocked: false,
                requirement: () => this.minigamesCompleted >= 8,
                requirementText: 'Complete 8 repair jobs',
                content: `TECHFIX SOLUTIONS - EMPLOYEE CHAT
                
[BOSS] Outstanding work! I just landed us a huge contract.

[BOSS] A local gaming cafe needs all their computers serviced. We're talking 20+ high-end gaming systems, all with different issues.

[BOSS] This is our chance to prove ourselves as the premier computer repair service in the city. I'm counting on you to handle the technical side.

[BOSS] You'll need all your advanced tools for this one - reflex testing for input lag, neural pattern analysis for AI optimization, the works.

[BOSS] Complete this contract successfully, and there's a big bonus in it for you - plus access to our premium tool upgrade catalog.

[YOU] This is exactly the kind of challenge I was hoping for! I'll make sure every system runs perfectly.

[BOSS] I knew I hired the right person. Go show them what we can do!`
            },
            {
                id: 'chapter5',
                title: 'Master Technician',
                icon: 'fas fa-crown',
                unlocked: false,
                requirement: () => this.minigamesCompleted >= 12,
                requirementText: 'Complete 12 repair jobs',
                content: `TECHFIX SOLUTIONS - EMPLOYEE CHAT
                
[BOSS] Congratulations! You've officially earned the title of Master Technician.

[BOSS] Your repair work has been phenomenal. Customer satisfaction is at an all-time high, and we're getting referrals left and right.

[BOSS] I'm promoting you to Senior Repair Specialist with access to our experimental diagnostic tools and premium client contracts.

[BOSS] You've also unlocked access to our customization shop - you can now personalize your workspace and tools with different themes and colors.

[BOSS] Keep up the excellent work. With skills like yours, we'll be the top repair service in the entire region!

[YOU] Thank you for believing in me! I love solving these computer puzzles and helping customers.

[BOSS] That's the spirit that makes a great technician. Welcome to the senior team!`
            }
        ];

        // Coins system for shop
        this.coins = 0;
        this.coinsPerSecond = 0;
        this.coinTimer = 0;

        // Background themes system
        this.currentTheme = 'default';
        this.unlockedThemes = ['default'];
        this.backgroundShopUnlocked = false;

        // Minigames system - More training modules/repair jobs
        this.minigames = [
            {
                id: 'basic_diagnostic',
                name: 'Basic Diagnostic Training',
                description: 'Learn to identify common computer problems',
                reward: 'Earn 50-200 fragments + repair experience',
                unlocked: true,
                icon: 'fas fa-stethoscope'
            },
            {
                id: 'memory_test',
                name: 'Memory Module Testing',
                description: 'Test RAM modules for stability and errors',
                reward: 'Earn 75-250 fragments based on accuracy',
                unlocked: true,
                icon: 'fas fa-memory'
            },
            {
                id: 'virus_removal',
                name: 'Virus Removal Protocol',
                description: 'Identify and remove malicious software patterns',
                reward: 'Earn 100-400 fragments for successful cleaning',
                unlocked: false,
                requirement: () => this.upgradesPurchased >= 3,
                requirementText: 'Need 3 upgrades (better antivirus tools)',
                icon: 'fas fa-shield-virus'
            },
            {
                id: 'network_diagnostics',
                name: 'Network Connectivity Test',
                description: 'Diagnose internet and local network issues',
                reward: 'Earn 125-350 fragments based on problem solving',
                unlocked: false,
                requirement: () => this.upgradesPurchased >= 5,
                requirementText: 'Need 5 upgrades (network analysis tools)',
                icon: 'fas fa-network-wired'
            },
            {
                id: 'hardware_stress',
                name: 'Hardware Stress Testing',
                description: 'Push components to their limits to find failures',
                reward: 'Earn 150-500 fragments based on thoroughness',
                unlocked: false,
                requirement: () => this.upgradesPurchased >= 8,
                requirementText: 'Need 8 upgrades (stress testing equipment)',
                icon: 'fas fa-tachometer-alt'
            },
            {
                id: 'data_recovery',
                name: 'Data Recovery Service',
                description: 'Recover lost files from damaged storage devices',
                reward: 'Earn 200-600 fragments for successful recovery',
                unlocked: false,
                requirement: () => this.upgradesPurchased >= 12,
                requirementText: 'Need 12 upgrades (recovery software)',
                icon: 'fas fa-undo'
            },
            {
                id: 'overclock_tuning',
                name: 'Performance Overclocking',
                description: 'Safely overclock CPUs and GPUs for better performance',
                reward: 'Earn 250-750 fragments based on stability achieved',
                unlocked: false,
                requirement: () => this.upgradesPurchased >= 15,
                requirementText: 'Need 15 upgrades (overclocking tools)',
                icon: 'fas fa-rocket'
            },
            {
                id: 'server_maintenance',
                name: 'Server Maintenance',
                description: 'Maintain and optimize enterprise server systems',
                reward: 'Earn 300-800 fragments for system optimization',
                unlocked: false,
                requirement: () => this.upgradesPurchased >= 18,
                requirementText: 'Need 18 upgrades (enterprise tools)',
                icon: 'fas fa-server'
            },
            {
                id: 'ai_calibration',
                name: 'AI System Calibration',
                description: 'Fine-tune artificial intelligence and machine learning systems',
                reward: 'Earn 400-1000 fragments for successful calibration',
                unlocked: false,
                requirement: () => this.upgradesPurchased >= 22,
                requirementText: 'Need 22 upgrades (AI diagnostic suite)',
                icon: 'fas fa-robot'
            },
            {
                id: 'quantum_debug',
                name: 'Quantum Computer Debugging',
                description: 'Debug quantum computing systems and qubit stability',
                reward: 'Earn 500-1200 fragments for quantum optimization',
                unlocked: false,
                requirement: () => this.upgradesPurchased >= 25,
                requirementText: 'Need 25 upgrades (quantum tools)',
                icon: 'fas fa-atom'
            }
        ];

        this.currentMinigame = null;

        // Upgrade definitions - reduced costs for better progression
        this.upgrades = [
            // Basic Engine Upgrades
            {
                name: 'Enable Anti-Aliasing',
                cost: 10,
                purchased: false,
                description: 'Smooth out those jagged edges',
                cssClass: 'antialiasing',
                apply: () => {
                    this.antiAlias = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Unlock Higher Polygon Count',
                cost: 30,
                purchased: false,
                description: 'More polygons, more detail',
                cssClass: 'high-poly',
                apply: () => {
                    this.highPoly = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Activate NPC AI',
                cost: 60,
                purchased: false,
                description: 'Bring your NPCs to life',
                cssClass: 'npc-ai',
                apply: () => {
                    this.npcAI = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Doubler Mk1',
                cost: 100,
                purchased: false,
                description: 'Double all code fragment gains',
                cssClass: 'fragment-doubler-1',
                apply: () => {
                    this.fragmentDoubler1 = true;
                    this.fragmentMultiplier *= 2;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Introduce Physics Engine',
                cost: 150,
                purchased: false,
                description: 'Real-world physics simulation',
                cssClass: 'physics-engine',
                apply: () => {
                    this.physicsEngine = true;
                    this.metricRates.frameRateStability += 0.01;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Enable Dynamic Lighting',
                cost: 200,
                purchased: false,
                description: 'Advanced lighting effects',
                cssClass: 'dynamic-lighting',
                apply: () => {
                    this.dynamicLighting = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Unlock Advanced Shaders',
                cost: 250,
                purchased: false,
                description: 'Next-gen visual effects',
                cssClass: 'advanced-shaders',
                apply: () => {
                    this.advancedShaders = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Optimize Memory Management',
                cost: 300,
                purchased: false,
                description: 'Reduce memory leaks and crashes',
                cssClass: 'memory-optimized',
                apply: () => {
                    this.memoryOptimized = true;
                    this.metricRates.frameRateStability += 0.01;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Multi-Threading Support',
                cost: 450,
                purchased: false,
                description: 'Parallel processing power',
                cssClass: 'multi-threaded',
                apply: () => {
                    this.multiThreaded = true;
                    this.metricRates.textureResolution += 0.015;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Auto Error Collector',
                cost: 500,
                purchased: false,
                description: 'Automatically collect error messages',
                cssClass: 'auto-collector',
                apply: () => {
                    this.autoCollector = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Doubler Mk2',
                cost: 600,
                purchased: false,
                description: 'Double all code fragment gains again',
                cssClass: 'fragment-doubler-2',
                apply: () => {
                    this.fragmentDoubler2 = true;
                    this.fragmentMultiplier *= 2;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Real-Time Ray Tracing',
                cost: 750,
                purchased: false,
                description: 'Photorealistic lighting',
                cssClass: 'ray-tracing',
                apply: () => {
                    this.rayTracing = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Lucky Code Scanner',
                cost: 800,
                purchased: false,
                description: 'Doubles lucky error spawn chance',
                cssClass: 'lucky-scanner',
                apply: () => {
                    this.luckyScanner = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Neural Network AI',
                cost: 900,
                purchased: false,
                description: 'Advanced machine learning',
                cssClass: 'neural-ai',
                apply: () => {
                    this.neuralAI = true;
                    this.errorInterval = Math.max(0.5, this.errorInterval - 0.5);
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Quantum Computing Engine',
                cost: 1200,
                purchased: false,
                description: 'Quantum processing capabilities',
                cssClass: 'quantum-engine',
                apply: () => {
                    this.quantumEngine = true;
                    this.metricRates.frameRateStability += 0.02;
                    this.metricRates.textureResolution += 0.02;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Probability Engine',
                cost: 1500,
                purchased: false,
                description: 'Triples lucky error spawn chance',
                cssClass: 'probability-engine',
                apply: () => {
                    this.probabilityEngine = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Holographic Rendering',
                cost: 1600,
                purchased: false,
                description: '3D holographic displays',
                cssClass: 'holographic',
                apply: () => {
                    this.holographic = true;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Time Dilation Engine',
                cost: 2100,
                purchased: false,
                description: 'Manipulate the flow of time',
                cssClass: 'time-dilation',
                apply: () => {
                    this.timeDilation = true;
                    this.metricRates.frameRateStability *= 1.5;
                    this.metricRates.textureResolution *= 1.5;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Doubler Mk3',
                cost: 2500,
                purchased: false,
                description: 'Triple code fragment gains',
                cssClass: 'fragment-doubler-3',
                apply: () => {
                    this.fragmentDoubler3 = true;
                    this.fragmentMultiplier *= 3;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Reality Distortion Field',
                cost: 2800,
                purchased: false,
                description: 'Bend reality to your will',
                cssClass: 'reality-distortion',
                apply: () => {
                    this.realityDistortion = true;
                    this.errorInterval = Math.max(0.2, this.errorInterval - 0.3);
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fortune Algorithm',
                cost: 3000,
                purchased: false,
                description: 'Quadruples lucky error spawn chance',
                cssClass: 'fortune-algorithm',
                apply: () => {
                    this.fortuneAlgorithm = true;
                    this.updateVisualFidelity();
                }
            },
            // Advanced Tier
            {
                name: 'Neural Mesh Network',
                cost: 4000,
                purchased: false,
                description: 'Distributed AI processing power',
                cssClass: 'neural-mesh',
                apply: () => {
                    this.neuralMesh = true;
                    this.metricRates.frameRateStability += 0.025;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Quantum Entanglement Core',
                cost: 5000,
                purchased: false,
                description: 'Instantaneous data transmission',
                cssClass: 'quantum-entanglement',
                apply: () => {
                    this.quantumEntanglement = true;
                    this.errorInterval = Math.max(0.15, this.errorInterval - 0.2);
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Plasma Cooling System',
                cost: 6000,
                purchased: false,
                description: 'Extreme overclocking capabilities',
                cssClass: 'plasma-cooling',
                apply: () => {
                    this.plasmaCooling = true;
                    this.metricRates.textureResolution += 0.03;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Doubler Mk4',
                cost: 8000,
                purchased: false,
                description: 'Quadruple code fragment gains',
                cssClass: 'fragment-doubler-4',
                apply: () => {
                    this.fragmentDoubler4 = true;
                    this.fragmentMultiplier *= 4;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Dimensional Processing Unit',
                cost: 10000,
                purchased: false,
                description: 'Process data across multiple dimensions',
                cssClass: 'dimensional-processing',
                apply: () => {
                    this.dimensionalProcessing = true;
                    this.metricRates.frameRateStability *= 1.8;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Crystalline Matrix Buffer',
                cost: 12000,
                purchased: false,
                description: 'Perfect data storage and retrieval',
                cssClass: 'crystalline-matrix',
                apply: () => {
                    this.crystallineMatrix = true;
                    this.metricRates.textureResolution *= 1.6;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Doubler Mk5',
                cost: 15000,
                purchased: false,
                description: 'Quintuple code fragment gains',
                cssClass: 'fragment-doubler-5',
                apply: () => {
                    this.fragmentDoubler5 = true;
                    this.fragmentMultiplier *= 5;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Hyperdimensional Cache',
                cost: 18000,
                purchased: false,
                description: 'Infinite storage capacity',
                cssClass: 'hyperdimensional-cache',
                apply: () => {
                    this.hyperdimensionalCache = true;
                    this.errorInterval = Math.max(0.1, this.errorInterval - 0.25);
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Singularity Engine',
                cost: 25000,
                purchased: false,
                description: 'Harness the power of black holes',
                cssClass: 'singularity-engine',
                apply: () => {
                    this.singularityEngine = true;
                    this.metricRates.frameRateStability *= 2.0;
                    this.metricRates.textureResolution *= 2.0;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Amplifier Alpha',
                cost: 30000,
                purchased: false,
                description: 'Multiply code fragment gains by 10',
                cssClass: 'fragment-amplifier-1',
                apply: () => {
                    this.fragmentAmplifier1 = true;
                    this.fragmentMultiplier *= 10;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Cosmic Ray Collector',
                cost: 35000,
                purchased: false,
                description: 'Harvest energy from cosmic radiation',
                cssClass: 'cosmic-ray',
                apply: () => {
                    this.cosmicRay = true;
                    this.errorInterval = Math.max(0.08, this.errorInterval - 0.3);
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Temporal Loop Optimizer',
                cost: 45000,
                purchased: false,
                description: 'Create infinite processing loops',
                cssClass: 'temporal-loop',
                apply: () => {
                    this.temporalLoop = true;
                    this.metricRates.frameRateStability *= 2.5;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Multiverse Synchronizer',
                cost: 60000,
                purchased: false,
                description: 'Sync with parallel universes',
                cssClass: 'multiverse-sync',
                apply: () => {
                    this.multiverseSync = true;
                    this.metricRates.textureResolution *= 2.2;
                    this.updateVisualFidelity();
                }
            },
            // Ultra Tier
            {
                name: 'Zero-Point Energy Tap',
                cost: 75000,
                purchased: false,
                description: 'Extract energy from quantum vacuum',
                cssClass: 'zero-point-energy',
                apply: () => {
                    this.zeroPointEnergy = true;
                    this.errorInterval = Math.max(0.05, this.errorInterval - 0.4);
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Amplifier Beta',
                cost: 100000,
                purchased: false,
                description: 'Multiply code fragment gains by 15',
                cssClass: 'fragment-amplifier-2',
                apply: () => {
                    this.fragmentAmplifier2 = true;
                    this.fragmentMultiplier *= 15;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Probability Manipulator',
                cost: 125000,
                purchased: false,
                description: 'Control the laws of chance',
                cssClass: 'probability-manipulator',
                apply: () => {
                    this.probabilityManipulator = true;
                    this.metricRates.frameRateStability *= 3.0;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Dark Matter Processor',
                cost: 150000,
                purchased: false,
                description: 'Harness invisible cosmic forces',
                cssClass: 'dark-matter',
                apply: () => {
                    this.darkMatter = true;
                    this.metricRates.textureResolution *= 2.8;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Amplifier Gamma',
                cost: 200000,
                purchased: false,
                description: 'Multiply code fragment gains by 25',
                cssClass: 'fragment-amplifier-3',
                apply: () => {
                    this.fragmentAmplifier3 = true;
                    this.fragmentMultiplier *= 25;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Universal Constant Modifier',
                cost: 250000,
                purchased: false,
                description: 'Rewrite the fundamental laws of physics',
                cssClass: 'universal-constant',
                apply: () => {
                    this.universalConstant = true;
                    this.metricRates.frameRateStability *= 3.5;
                    this.metricRates.textureResolution *= 3.0;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Information Paradox Resolver',
                cost: 300000,
                purchased: false,
                description: 'Solve unsolvable computational problems',
                cssClass: 'information-paradox',
                apply: () => {
                    this.informationParadox = true;
                    this.errorInterval = Math.max(0.03, this.errorInterval - 0.5);
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Multiplexer Omega',
                cost: 400000,
                purchased: false,
                description: 'Multiply code fragment gains by 50',
                cssClass: 'fragment-multiplexer-1',
                apply: () => {
                    this.fragmentMultiplexer1 = true;
                    this.fragmentMultiplier *= 50;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Consciousness Upload Matrix',
                cost: 500000,
                purchased: false,
                description: 'Digital immortality achieved',
                cssClass: 'consciousness-upload',
                apply: () => {
                    this.consciousnessUpload = true;
                    this.metricRates.frameRateStability *= 4.0;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Reality Compiler',
                cost: 650000,
                purchased: false,
                description: 'Compile new realities from code',
                cssClass: 'reality-compiler',
                apply: () => {
                    this.realityCompiler = true;
                    this.metricRates.textureResolution *= 3.5;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Fragment Infinity Core',
                cost: 800000,
                purchased: false,
                description: 'Multiply code fragment gains by 100',
                cssClass: 'fragment-infinity',
                apply: () => {
                    this.fragmentInfinity = true;
                    this.fragmentMultiplier *= 100;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Omnipotence Protocol',
                cost: 1000000,
                purchased: false,
                description: 'Ultimate power over all systems',
                cssClass: 'omnipotence-protocol',
                apply: () => {
                    this.omnipotenceProtocol = true;
                    this.metricRates.frameRateStability *= 5.0;
                    this.metricRates.textureResolution *= 4.0;
                    this.errorInterval = Math.max(0.01, this.errorInterval - 1.0);
                    this.updateVisualFidelity();
                }
            },
            // Shop and coin generation upgrades
            {
                name: 'Customer Satisfaction Tracker',
                cost: 1500,
                purchased: false,
                description: 'Start earning coins from satisfied customers',
                cssClass: 'customer-satisfaction',
                apply: () => {
                    this.customerSatisfaction = true;
                    this.coinsPerSecond += 0.5;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Professional Certification',
                cost: 3000,
                purchased: false,
                description: 'Earn more coins from premium services',
                cssClass: 'professional-cert',
                apply: () => {
                    this.professionalCert = true;
                    this.coinsPerSecond += 1.0;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Background Theme Shop',
                cost: 5000,
                purchased: false,
                description: 'Unlock workspace customization shop',
                cssClass: 'theme-shop',
                apply: () => {
                    this.backgroundShopUnlocked = true;
                    this.showNotification('Background Theme Shop unlocked!', 'shop');
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Express Service Fee',
                cost: 7500,
                purchased: false,
                description: 'Charge premium for fast repairs (+2 coins/sec)',
                cssClass: 'express-service',
                apply: () => {
                    this.expressService = true;
                    this.coinsPerSecond += 2.0;
                    this.updateVisualFidelity();
                }
            },
            {
                name: 'Business Referral Program',
                cost: 12000,
                purchased: false,
                description: 'Earn coins from customer referrals (+3 coins/sec)',
                cssClass: 'referral-program',
                apply: () => {
                    this.referralProgram = true;
                    this.coinsPerSecond += 3.0;
                    this.updateVisualFidelity();
                }
            }
        ];
        
        // Upgrade states
        this.antiAlias = false;
        this.highPoly = false;
        this.npcAI = false;
        this.physicsEngine = false;
        this.dynamicLighting = false;
        this.advancedShaders = false;
        this.memoryOptimized = false;
        this.multiThreaded = false;
        this.rayTracing = false;
        this.neuralAI = false;
        this.quantumEngine = false;
        this.holographic = false;
        this.timeDilation = false;
        this.realityDistortion = false;
        this.autoCollector = false;
        this.luckyScanner = false;
        this.probabilityEngine = false;
        this.fortuneAlgorithm = false;
        
        // Error message system
        this.errorMessages = [];
        this.errorTimer = 0;
        this.errorInterval = 2;
        this.errorId = 0;
        
        // Code fragment decay system
        this.decayTimer = 0;
        this.decayInterval = 5; // Check every 5 seconds
        this.decayThreshold = 20; // If combined metrics below this, start decay
        
        // Canvas and context
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvasContainer = document.querySelector('.canvas-container');
        this.errorContainer = document.getElementById('errorContainer');
        
        // Auto-collection interval
        this.autoCollectionTimer = 0;
        this.autoCollectionInterval = 1; // Collect every second
        
        // Initialize game
        this.init();
        this.createUpgradeButtons();
        this.createAchievementsList();
        this.setupEventListeners();
        this.gameLoop();
    }
    
    init() {
        // Set up canvas
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        
        // Initialize visual fidelity
        this.visualFidelity = 0;
        this.updateVisualFidelity();
    }
    
    setupEventListeners() {
        // Restart button
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restart();
        });

        // Tab switching
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.getAttribute('data-tab');
                this.switchTab(tabName);
            });
        });

        // Initialize story and minigames
        this.createStoryContent();
        this.createMinigamesList();
        this.createShopContent();
    }

    switchTab(tabName) {
        // Remove active class from all tabs and buttons
        document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
        
        // Add active class to selected tab and button
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');
        
        // Update content when switching to story or minigames
        if (tabName === 'story') {
            this.updateStoryContent();
        } else if (tabName === 'minigames') {
            this.updateMinigamesList();
        } else if (tabName === 'shop') {
            this.updateShopContent();
        }
    }

    createShopContent() {
        const shopContainer = document.getElementById('shopContent');
        
        if (!this.backgroundShopUnlocked) {
            shopContainer.innerHTML = `
                <div class="shop-locked">
                    <i class="fas fa-lock"></i>
                    <p>Purchase the "Background Theme Shop" upgrade to unlock customization options!</p>
                </div>
            `;
            return;
        }

        const themes = [
            {
                id: 'default',
                name: 'Classic Terminal',
                cost: 0,
                preview: 'theme-default'
            },
            {
                id: 'blue-green',
                name: 'Ocean Tech',
                cost: 100,
                preview: 'theme-blue-green'
            },
            {
                id: 'red-green',
                name: 'Matrix Red',
                cost: 150,
                preview: 'theme-red-green'
            },
            {
                id: 'pink-green',
                name: 'Cyberpunk Pink',
                cost: 200,
                preview: 'theme-pink-green'
            }
        ];

        const themeGrid = themes.map(theme => {
            const isUnlocked = this.unlockedThemes.includes(theme.id);
            const isActive = this.currentTheme === theme.id;
            const canAfford = this.coins >= theme.cost;
            
            return `
                <div class="theme-item ${isUnlocked ? 'purchased' : ''} ${isActive ? 'active' : ''}" 
                     data-theme="${theme.id}" data-cost="${theme.cost}">
                    <div class="theme-preview ${theme.preview}"></div>
                    <div class="theme-name">${theme.name}</div>
                    <div class="theme-cost ${isUnlocked ? 'purchased' : ''}">
                        ${isUnlocked ? (isActive ? 'ACTIVE' : 'OWNED') : `${theme.cost} Coins`}
                    </div>
                </div>
            `;
        }).join('');

        shopContainer.innerHTML = `
            <div class="theme-grid">
                ${themeGrid}
            </div>
        `;

        // Add click handlers for theme items
        document.querySelectorAll('.theme-item').forEach(item => {
            item.addEventListener('click', () => {
                const themeId = item.dataset.theme;
                const cost = parseInt(item.dataset.cost);
                this.selectTheme(themeId, cost);
            });
        });
    }

    updateShopContent() {
        if (this.backgroundShopUnlocked) {
            this.createShopContent();
        }
    }

    selectTheme(themeId, cost) {
        // If already unlocked, just switch to it
        if (this.unlockedThemes.includes(themeId)) {
            this.currentTheme = themeId;
            this.applyTheme(themeId);
            this.createShopContent();
            this.showNotification(`Switched to ${themeId} theme!`, 'success');
            return;
        }

        // If not unlocked, try to purchase it
        if (this.coins >= cost) {
            this.coins -= cost;
            this.unlockedThemes.push(themeId);
            this.currentTheme = themeId;
            this.applyTheme(themeId);
            this.createShopContent();
            this.showNotification(`Purchased and activated ${themeId} theme!`, 'success');
        } else {
            this.showNotification(`Not enough coins! Need ${cost - this.coins} more coins.`, 'error');
        }
    }

    applyTheme(themeId) {
        // Remove all theme classes
        document.body.classList.remove('theme-default', 'theme-blue-green', 'theme-red-green', 'theme-pink-green');
        
        // Add the selected theme class
        if (themeId !== 'default') {
            document.body.classList.add(`theme-${themeId}`);
        }
    }

    createStoryContent() {
        const storyContainer = document.getElementById('storyContent');
        storyContainer.innerHTML = '';
        
        this.storyChapters.forEach((chapter, index) => {
            const chapterDiv = document.createElement('div');
            chapterDiv.className = `story-chapter ${chapter.unlocked ? '' : 'locked'}`;
            chapterDiv.innerHTML = `
                <div class="story-chapter-title">
                    <i class="${chapter.icon}"></i>
                    Chapter ${index + 1}: ${chapter.title}
                </div>
                <div class="story-chapter-text">
                    ${chapter.unlocked ? chapter.content.replace(/\n/g, '<br>') : 'This chapter is locked. Complete the requirements to unlock it.'}
                </div>
                ${!chapter.unlocked ? `<div class="story-requirement">Required: ${chapter.requirementText}</div>` : ''}
            `;
            storyContainer.appendChild(chapterDiv);
        });
    }

    updateStoryContent() {
        this.storyChapters.forEach((chapter, index) => {
            // Check if chapter should be unlocked
            if (!chapter.unlocked && chapter.requirement && chapter.requirement()) {
                chapter.unlocked = true;
                this.showNotification(`New story chapter unlocked: ${chapter.title}`, 'story');
            }
        });
        this.createStoryContent();
    }

    createMinigamesList() {
        const minigamesContainer = document.getElementById('minigamesList');
        minigamesContainer.innerHTML = '';
        
        this.minigames.forEach(minigame => {
            const isUnlocked = minigame.unlocked || (minigame.requirement && minigame.requirement());
            
            const minigameDiv = document.createElement('div');
            minigameDiv.className = `minigame-item ${isUnlocked ? '' : 'locked'}`;
            minigameDiv.innerHTML = `
                <div class="minigame-name">
                    <i class="${minigame.icon}"></i>
                    ${minigame.name}
                </div>
                <div class="minigame-desc">${minigame.description}</div>
                <div class="minigame-reward">${minigame.reward}</div>
                ${!isUnlocked ? `<div class="story-requirement">${minigame.requirementText}</div>` : ''}
            `;
            
            if (isUnlocked) {
                minigameDiv.addEventListener('click', () => this.startMinigame(minigame.id));
            }
            
            minigamesContainer.appendChild(minigameDiv);
        });
    }

    updateMinigamesList() {
        this.minigames.forEach(minigame => {
            // Check if minigame should be unlocked
            if (!minigame.unlocked && minigame.requirement && minigame.requirement()) {
                minigame.unlocked = true;
                this.showNotification(`New minigame unlocked: ${minigame.name}`, 'minigame');
            }
        });
        this.createMinigamesList();
    }

    startMinigame(minigameId) {
        this.currentMinigame = minigameId;
        const minigameArea = document.getElementById('minigameArea');
        const minigameSelector = document.querySelector('.minigame-selector');
        
        minigameSelector.style.display = 'none';
        minigameArea.style.display = 'flex';
        
        switch(minigameId) {
            case 'basic_diagnostic':
                this.initBasicDiagnostic();
                break;
            case 'memory_test':
                this.initMemoryTest();
                break;
            case 'virus_removal':
                this.initVirusRemoval();
                break;
            case 'network_diagnostics':
                this.initNetworkDiagnostics();
                break;
            case 'hardware_stress':
                this.initHardwareStress();
                break;
            case 'data_recovery':
                this.initDataRecovery();
                break;
            case 'overclock_tuning':
                this.initOverclockTuning();
                break;
            case 'server_maintenance':
                this.initServerMaintenance();
                break;
            case 'ai_calibration':
                this.initAICalibration();
                break;
            case 'quantum_debug':
                this.initQuantumDebug();
                break;
        }
    }

    closeMinigame() {
        const minigameArea = document.getElementById('minigameArea');
        const minigameSelector = document.querySelector('.minigame-selector');
        
        minigameArea.style.display = 'none';
        minigameSelector.style.display = 'block';
        minigameArea.innerHTML = '';
        this.currentMinigame = null;
    }

    // Memory Hack Minigame
    initMemoryHack() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Memory Sequence Hack</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div class="minigame-stats">
                    <div class="stat-item">
                        <div class="stat-label">Level</div>
                        <div class="stat-value" id="memoryLevel">1</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Score</div>
                        <div class="stat-value" id="memoryScore">0</div>
                    </div>
                </div>
                <div class="memory-sequence">
                    <div class="memory-button" data-index="0"><i class="fas fa-terminal"></i></div>
                    <div class="memory-button" data-index="1"><i class="fas fa-code"></i></div>
                    <div class="memory-button" data-index="2"><i class="fas fa-bug"></i></div>
                    <div class="memory-button" data-index="3"><i class="fas fa-shield-alt"></i></div>
                    <div class="memory-button" data-index="4"><i class="fas fa-key"></i></div>
                    <div class="memory-button" data-index="5"><i class="fas fa-lock"></i></div>
                </div>
                <button class="minigame-button" id="memoryStart">START SEQUENCE</button>
                <div id="memoryInstructions">Watch the sequence, then repeat it</div>
            </div>
        `;
        
        this.memoryGame = {
            sequence: [],
            playerSequence: [],
            level: 1,
            score: 0,
            isShowing: false,
            isPlaying: false
        };
        
        document.getElementById('memoryStart').addEventListener('click', () => this.startMemorySequence());
        document.querySelectorAll('.memory-button').forEach(button => {
            button.addEventListener('click', (e) => this.memoryButtonClick(parseInt(e.target.closest('.memory-button').dataset.index)));
        });
    }

    startMemorySequence() {
        if (this.memoryGame.isShowing || this.memoryGame.isPlaying) return;
        
        this.memoryGame.sequence = [];
        this.memoryGame.playerSequence = [];
        
        // Generate sequence
        for (let i = 0; i < this.memoryGame.level + 2; i++) {
            this.memoryGame.sequence.push(Math.floor(Math.random() * 6));
        }
        
        this.memoryGame.isShowing = true;
        document.getElementById('memoryInstructions').textContent = 'Watch carefully...';
        document.getElementById('memoryStart').disabled = true;
        
        this.showMemorySequence(0);
    }

    showMemorySequence(index) {
        if (index >= this.memoryGame.sequence.length) {
            this.memoryGame.isShowing = false;
            this.memoryGame.isPlaying = true;
            document.getElementById('memoryInstructions').textContent = 'Repeat the sequence!';
            return;
        }
        
        const buttonIndex = this.memoryGame.sequence[index];
        const button = document.querySelector(`[data-index="${buttonIndex}"]`);
        
        button.classList.add('active');
        setTimeout(() => {
            button.classList.remove('active');
            setTimeout(() => this.showMemorySequence(index + 1), 200);
        }, 600);
    }

    memoryButtonClick(index) {
        if (!this.memoryGame.isPlaying) return;
        
        this.memoryGame.playerSequence.push(index);
        const button = document.querySelector(`[data-index="${index}"]`);
        
        if (this.memoryGame.sequence[this.memoryGame.playerSequence.length - 1] === index) {
            button.classList.add('correct');
            setTimeout(() => button.classList.remove('correct'), 300);
            
            if (this.memoryGame.playerSequence.length === this.memoryGame.sequence.length) {
                // Level complete
                this.memoryGame.score += this.memoryGame.level * 25;
                this.memoryGame.level++;
                
                const fragments = this.memoryGame.score + Math.floor(Math.random() * 100);
                this.metrics.codeFragments += fragments;
                
                document.getElementById('memoryLevel').textContent = this.memoryGame.level;
                document.getElementById('memoryScore').textContent = this.memoryGame.score;
                document.getElementById('memoryInstructions').textContent = `Level complete! +${fragments} fragments`;
                
                this.memoryGame.isPlaying = false;
                document.getElementById('memoryStart').disabled = false;
                
                this.showNotification(`Memory hack complete! +${fragments} fragments`, 'success');
                this.minigamesCompleted++;
                this.checkStoryUnlocks();
            }
        } else {
            // Wrong button
            button.classList.add('wrong');
            setTimeout(() => button.classList.remove('wrong'), 300);
            
            const fragments = Math.max(10, this.memoryGame.score);
            this.metrics.codeFragments += fragments;
            
            document.getElementById('memoryInstructions').textContent = `Sequence failed! +${fragments} fragments (consolation)`;
            this.memoryGame.isPlaying = false;
            this.memoryGame.level = 1;
            this.memoryGame.score = 0;
            document.getElementById('memoryLevel').textContent = this.memoryGame.level;
            document.getElementById('memoryScore').textContent = this.memoryGame.score;
            document.getElementById('memoryStart').disabled = false;
        }
    }

    // Code Breaker Minigame
    initCodeBreaker() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Binary Code Breaker</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div class="minigame-stats">
                    <div class="stat-item">
                        <div class="stat-label">Messages Decoded</div>
                        <div class="stat-value" id="codeCount">0</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Time Left</div>
                        <div class="stat-value" id="codeTimer">60</div>
                    </div>
                </div>
                <div class="code-display" id="codeDisplay">Loading encrypted message...</div>
                <input type="text" class="code-input" id="codeInput" placeholder="Enter decoded message" maxlength="20">
                <button class="minigame-button" id="codeSubmit">SUBMIT DECODE</button>
                <button class="minigame-button" id="codeNew">NEW MESSAGE</button>
                <div id="codeInstructions">Decode the binary message to English text</div>
            </div>
        `;
        
        this.codeGame = {
            currentMessage: '',
            currentBinary: '',
            decoded: 0,
            timeLeft: 60,
            timer: null
        };
        
        document.getElementById('codeSubmit').addEventListener('click', () => this.submitCode());
        document.getElementById('codeNew').addEventListener('click', () => this.generateNewCode());
        document.getElementById('codeInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitCode();
        });
        
        this.generateNewCode();
        this.startCodeTimer();
    }

    generateNewCode() {
        const messages = ['HACK', 'CODE', 'DATA', 'BYTE', 'FIRE', 'CORE', 'LINK', 'SYNC', 'NANO', 'ZERO'];
        this.codeGame.currentMessage = messages[Math.floor(Math.random() * messages.length)];
        
        // Convert to binary
        this.codeGame.currentBinary = this.codeGame.currentMessage.split('').map(char => 
            char.charCodeAt(0).toString(2).padStart(8, '0')
        ).join(' ');
        
        document.getElementById('codeDisplay').textContent = this.codeGame.currentBinary;
        document.getElementById('codeInput').value = '';
        document.getElementById('codeInput').focus();
    }

    submitCode() {
        const input = document.getElementById('codeInput').value.toUpperCase();
        if (input === this.codeGame.currentMessage) {
            this.codeGame.decoded++;
            const fragments = 100 + Math.floor(Math.random() * 400);
            this.metrics.codeFragments += fragments;
            
            document.getElementById('codeCount').textContent = this.codeGame.decoded;
            document.getElementById('codeInstructions').textContent = `Correct! +${fragments} fragments`;
            
            this.showNotification(`Message decoded! +${fragments} fragments`, 'success');
            this.minigamesCompleted++;
            this.checkStoryUnlocks();
            
            setTimeout(() => {
                this.generateNewCode();
                document.getElementById('codeInstructions').textContent = 'Decode the binary message to English text';
            }, 1500);
        } else {
            document.getElementById('codeInstructions').textContent = 'Incorrect! Try again...';
            document.getElementById('codeInput').value = '';
        }
    }

    startCodeTimer() {
        this.codeGame.timer = setInterval(() => {
            this.codeGame.timeLeft--;
            document.getElementById('codeTimer').textContent = this.codeGame.timeLeft;
            
            if (this.codeGame.timeLeft <= 0) {
                this.endCodeBreaker();
            }
        }, 1000);
    }

    endCodeBreaker() {
        clearInterval(this.codeGame.timer);
        const bonusFragments = this.codeGame.decoded * 50;
        this.metrics.codeFragments += bonusFragments;
        
        document.getElementById('codeInstructions').textContent = `Time's up! Session complete. Bonus: +${bonusFragments} fragments`;
        document.getElementById('codeSubmit').disabled = true;
        document.getElementById('codeNew').disabled = true;
    }

    // Reflex System Minigame
    initReflexSystem() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">System Response Test</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div class="minigame-stats">
                    <div class="stat-item">
                        <div class="stat-label">Targets Hit</div>
                        <div class="stat-value" id="reflexHits">0</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Time Left</div>
                        <div class="stat-value" id="reflexTimer">30</div>
                    </div>
                </div>
                <div class="reflex-area" id="reflexArea">
                    <div style="color: var(--text-dim); text-align: center; margin-top: 120px;">Click START to begin</div>
                </div>
                <button class="minigame-button" id="reflexStart">START TEST</button>
                <div id="reflexInstructions">Click the red targets as quickly as possible</div>
            </div>
        `;
        
        this.reflexGame = {
            hits: 0,
            timeLeft: 30,
            timer: null,
            targetTimer: null,
            isActive: false
        };
        
        document.getElementById('reflexStart').addEventListener('click', () => this.startReflexTest());
    }

    startReflexTest() {
        this.reflexGame.isActive = true;
        this.reflexGame.hits = 0;
        this.reflexGame.timeLeft = 30;
        
        document.getElementById('reflexStart').disabled = true;
        document.getElementById('reflexArea').innerHTML = '';
        
        // Start game timer
        this.reflexGame.timer = setInterval(() => {
            this.reflexGame.timeLeft--;
            document.getElementById('reflexTimer').textContent = this.reflexGame.timeLeft;
            
            if (this.reflexGame.timeLeft <= 0) {
                this.endReflexTest();
            }
        }, 1000);
        
        // Start spawning targets
        this.spawnReflexTarget();
    }

    spawnReflexTarget() {
        if (!this.reflexGame.isActive) return;
        
        const area = document.getElementById('reflexArea');
        const target = document.createElement('div');
        target.className = 'reflex-target';
        target.textContent = '!';
        
        // Random position
        const maxX = area.clientWidth - 100;
        const maxY = area.clientHeight - 100;
        target.style.left = Math.random() * maxX + 'px';
        target.style.top = Math.random() * maxY + 'px';
        
        target.addEventListener('click', () => {
            this.reflexGame.hits++;
            document.getElementById('reflexHits').textContent = this.reflexGame.hits;
            target.remove();
            
            const fragments = 15 + Math.floor(Math.random() * 20);
            this.metrics.codeFragments += fragments;
        });
        
        area.appendChild(target);
        
        // Remove target after 2 seconds if not clicked
        setTimeout(() => {
            if (target.parentNode) {
                target.remove();
            }
        }, 2000);
        
        // Spawn next target
        if (this.reflexGame.isActive) {
            this.reflexGame.targetTimer = setTimeout(() => this.spawnReflexTarget(), 500 + Math.random() * 1000);
        }
    }

    endReflexTest() {
        this.reflexGame.isActive = false;
        clearInterval(this.reflexGame.timer);
        clearTimeout(this.reflexGame.targetTimer);
        
        const bonusFragments = this.reflexGame.hits * 25;
        this.metrics.codeFragments += bonusFragments;
        
        document.getElementById('reflexInstructions').textContent = `Test complete! Bonus: +${bonusFragments} fragments`;
        document.getElementById('reflexArea').innerHTML = `<div style="color: var(--primary-green); text-align: center; margin-top: 120px;">Test Complete!<br>Targets Hit: ${this.reflexGame.hits}</div>`;
        
        this.showNotification(`Reflex test complete! Total bonus: +${bonusFragments} fragments`, 'success');
        this.minigamesCompleted++;
        this.checkStoryUnlocks();
    }

    // Pattern Sync (Advanced minigame)
    initPatternSync() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Neural Pattern Sync</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div class="minigame-stats">
                    <div class="stat-item">
                        <div class="stat-label">Sync Level</div>
                        <div class="stat-value" id="syncLevel">0%</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Neural Coherence</div>
                        <div class="stat-value" id="syncCoherence">UNSTABLE</div>
                    </div>
                </div>
                <div style="text-align: center; margin: 40px 0;">
                    <div style="font-size: 24px; color: var(--primary-green); margin-bottom: 20px;">
                        SYNCHRONIZING WITH ENGINE EATER...
                    </div>
                    <div style="font-size: 48px; color: var(--lucky-gold); animation: pulse 1s infinite;" id="syncDisplay">
                        ∞
                    </div>
                </div>
                <button class="minigame-button" id="syncStart">INITIATE SYNC</button>
                <div id="syncInstructions">Connect your consciousness with the Engine Eater's neural patterns</div>
            </div>
        `;
        
        document.getElementById('syncStart').addEventListener('click', () => this.startPatternSync());
    }

    startPatternSync() {
        const syncLevel = document.getElementById('syncLevel');
        const syncCoherence = document.getElementById('syncCoherence');
        const syncDisplay = document.getElementById('syncDisplay');
        const syncInstructions = document.getElementById('syncInstructions');
        
        let progress = 0;
        const symbols = ['∞', '◊', '※', '♦', '▲', '●', '■', '★'];
        let symbolIndex = 0;
        
        const syncTimer = setInterval(() => {
            progress += Math.random() * 15;
            symbolIndex = (symbolIndex + 1) % symbols.length;
            
            syncLevel.textContent = Math.min(100, Math.floor(progress)) + '%';
            syncDisplay.textContent = symbols[symbolIndex];
            
            if (progress < 25) {
                syncCoherence.textContent = 'UNSTABLE';
            } else if (progress < 50) {
                syncCoherence.textContent = 'CONNECTING';
            } else if (progress < 75) {
                syncCoherence.textContent = 'SYNCING';
            } else if (progress < 100) {
                syncCoherence.textContent = 'MERGING';
            } else {
                clearInterval(syncTimer);
                this.completePatternSync();
            }
        }, 300);
        
        syncInstructions.textContent = 'Neural synchronization in progress...';
        document.getElementById('syncStart').disabled = true;
    }

    completePatternSync() {
        const megaFragments = 1000 + Math.floor(Math.random() * 2000);
        this.metrics.codeFragments += megaFragments;
        
        document.getElementById('syncLevel').textContent = '100%';
        document.getElementById('syncCoherence').textContent = 'COMPLETE';
        document.getElementById('syncDisplay').textContent = '◈';
        document.getElementById('syncInstructions').textContent = `Synchronization complete! The Engine Eater shares its power with you. +${megaFragments} fragments!`;
        
        // Unlock final story chapter if not already unlocked
        const finalChapter = this.storyChapters[4];
        if (!finalChapter.unlocked && this.metrics.codeFragments >= 50000) {
            finalChapter.unlocked = true;
            this.showNotification('Final story chapter unlocked!', 'story');
        }
        
        this.showNotification(`Neural sync complete! Massive bonus: +${megaFragments} fragments`, 'success');
        this.minigamesCompleted++;
        this.checkStoryUnlocks();
    }

    // Simple repair job implementations
    initBasicDiagnostic() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Basic Diagnostic Training</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Running system diagnostics...
                    </div>
                    <div style="font-size: 48px; color: var(--lucky-gold); animation: pulse 1s infinite;">
                        🔧
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Basic Diagnostic', 75, 175)">START DIAGNOSTIC</button>
                </div>
            </div>
        `;
    }

    initMemoryTest() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Memory Module Testing</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Testing RAM modules for errors...
                    </div>
                    <div style="font-size: 48px; color: var(--lucky-gold); animation: pulse 1s infinite;">
                        💾
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Memory Test', 100, 200)">RUN MEMORY TEST</button>
                </div>
            </div>
        `;
    }

    initVirusRemoval() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Virus Removal Protocol</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Scanning for malicious software...
                    </div>
                    <div style="font-size: 48px; color: var(--error-red); animation: pulse 1s infinite;">
                        🛡️
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Virus Removal', 150, 300)">START ANTIVIRUS SCAN</button>
                </div>
            </div>
        `;
    }

    initNetworkDiagnostics() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Network Connectivity Test</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Testing network connectivity...
                    </div>
                    <div style="font-size: 48px; color: var(--lucky-gold); animation: pulse 1s infinite;">
                        🌐
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Network Diagnostics', 175, 350)">PING NETWORK</button>
                </div>
            </div>
        `;
    }

    initHardwareStress() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Hardware Stress Testing</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Running stress tests on hardware...
                    </div>
                    <div style="font-size: 48px; color: var(--warning-orange); animation: pulse 1s infinite;">
                        ⚡
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Hardware Stress Test', 200, 450)">BEGIN STRESS TEST</button>
                </div>
            </div>
        `;
    }

    initDataRecovery() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Data Recovery Service</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Recovering lost data files...
                    </div>
                    <div style="font-size: 48px; color: var(--secondary-green); animation: pulse 1s infinite;">
                        💾
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Data Recovery', 250, 550)">START RECOVERY</button>
                </div>
            </div>
        `;
    }

    initOverclockTuning() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Performance Overclocking</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Tuning CPU and GPU performance...
                    </div>
                    <div style="font-size: 48px; color: var(--lucky-gold); animation: pulse 1s infinite;">
                        🚀
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Overclocking', 300, 650)">OPTIMIZE PERFORMANCE</button>
                </div>
            </div>
        `;
    }

    initServerMaintenance() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Server Maintenance</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Maintaining enterprise servers...
                    </div>
                    <div style="font-size: 48px; color: var(--primary-green); animation: pulse 1s infinite;">
                        🖥️
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Server Maintenance', 350, 750)">UPDATE SERVERS</button>
                </div>
            </div>
        `;
    }

    initAICalibration() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">AI System Calibration</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Calibrating AI neural networks...
                    </div>
                    <div style="font-size: 48px; color: var(--lucky-gold); animation: pulse 1s infinite;">
                        🤖
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('AI Calibration', 450, 900)">CALIBRATE AI</button>
                </div>
            </div>
        `;
    }

    initQuantumDebug() {
        const minigameArea = document.getElementById('minigameArea');
        minigameArea.innerHTML = `
            <div class="minigame-header">
                <div class="minigame-title">Quantum Computer Debugging</div>
                <button class="minigame-close" onclick="game.closeMinigame()">CLOSE</button>
            </div>
            <div class="minigame-content">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 18px; color: var(--primary-green); margin-bottom: 20px;">
                        Debugging quantum systems...
                    </div>
                    <div style="font-size: 48px; color: var(--primary-green); animation: pulse 1s infinite;">
                        ⚛️
                    </div>
                    <button class="minigame-button" onclick="game.completeSimpleRepair('Quantum Debug', 550, 1100)">DEBUG QUBITS</button>
                </div>
            </div>
        `;
    }

    completeSimpleRepair(repairType, minFragments, maxFragments) {
        const fragments = minFragments + Math.floor(Math.random() * (maxFragments - minFragments));
        this.metrics.codeFragments += fragments;
        this.minigamesCompleted++;
        this.checkStoryUnlocks();
        
        this.showNotification(`${repairType} complete! +${fragments} fragments`, 'success');
        
        setTimeout(() => {
            this.closeMinigame();
        }, 2000);
    }
    
    createUpgradeButtons() {
        const upgradesList = document.getElementById('upgradesList');
        upgradesList.innerHTML = '';
        
        this.upgrades.forEach((upgrade, index) => {
            const upgradeDiv = document.createElement('div');
            upgradeDiv.className = 'upgrade-item' + (upgrade.purchased ? ' purchased' : '');
            upgradeDiv.innerHTML = `
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <div class="upgrade-name">${upgrade.name}</div>
                        <small class="text-muted">${upgrade.description}</small>
                    </div>
                    <div class="upgrade-cost">
                        <i class="fas fa-code"></i> ${upgrade.cost}
                    </div>
                </div>
            `;
            
            if (!upgrade.purchased) {
                upgradeDiv.addEventListener('click', () => {
                    this.purchaseUpgrade(index);
                });
            }
            
            upgradesList.appendChild(upgradeDiv);
        });
    }
    
    createAchievementsList() {
        const achievementsList = document.getElementById('achievementsList');
        achievementsList.innerHTML = '';
        
        this.achievements.forEach(achievement => {
            const achievementDiv = document.createElement('div');
            achievementDiv.className = 'achievement-item' + (achievement.unlocked ? ' unlocked' : '');
            achievementDiv.innerHTML = `
                <div class="achievement-icon">
                    <i class="fas ${achievement.unlocked ? 'fa-trophy' : 'fa-lock'}"></i>
                </div>
                <div class="achievement-info">
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-desc">${achievement.description}</div>
                </div>
            `;
            
            achievementsList.appendChild(achievementDiv);
        });
    }
    
    spawnErrorMessage() {
        const msgTypes = [
            'NullReference',
            'Stack Overflow', 
            'Segmentation Fault',
            'Texture Glitch',
            'Memory Leak',
            'Race Condition',
            'Shader Panic',
            'Buffer Underrun',
            'Heap Corruption'
        ];
        
        // Calculate lucky error chance based on upgrades
        let luckyChance = 0.05; // Base 5% chance
        if (this.luckyScanner) luckyChance *= 2;
        if (this.probabilityEngine) luckyChance *= 3;
        if (this.fortuneAlgorithm) luckyChance *= 4;
        
        // Super Lucky Mega Jackpot chance (affected by lucky upgrades)
        let megaJackpotChance = 0.001; // Base 0.1% chance
        if (this.luckyScanner) megaJackpotChance *= 2;
        if (this.probabilityEngine) megaJackpotChance *= 3;
        if (this.fortuneAlgorithm) megaJackpotChance *= 4;
        
        const isMegaJackpot = Math.random() < megaJackpotChance;
        const isLucky = !isMegaJackpot && Math.random() < luckyChance;
        
        let msg, className, fragments;
        
        if (isMegaJackpot) {
            msg = 'SUPER LUCKY MEGA JACKPOT!!!';
            className = 'error-message mega-jackpot-error';
            fragments = 1000 + Math.floor(Math.random() * 19000); // 1000-20000 fragments
        } else if (isLucky) {
            msg = 'LUCKY CRITICAL ERROR!';
            className = 'error-message lucky-error';
            fragments = 10 + Math.floor(Math.random() * 15); // 10-25 fragments
        } else {
            msg = msgTypes[Math.floor(Math.random() * msgTypes.length)];
            className = 'error-message';
            fragments = 1 + Math.floor(Math.random() * 3); // 1-3 fragments
        }
        
        const x = Math.random() * (this.canvasContainer.offsetWidth - 180);
        const y = Math.random() * (this.canvasContainer.offsetHeight - 100) + 50;
        
        const errorDiv = document.createElement('div');
        errorDiv.className = className;
        
        if (isMegaJackpot) {
            errorDiv.innerHTML = `<i class="fas fa-gem"></i> ${msg} <i class="fas fa-gem"></i>`;
        } else if (isLucky) {
            errorDiv.innerHTML = `<i class="fas fa-star"></i> ${msg} <i class="fas fa-star"></i>`;
        } else {
            errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Error: ${msg}`;
        }
        
        errorDiv.style.left = x + 'px';
        errorDiv.style.top = y + 'px';
        
        const errorId = this.errorId++;
        const errorData = {
            id: errorId,
            element: errorDiv,
            timer: 0,
            maxTime: isMegaJackpot ? 8 + Math.random() * 4 : (isLucky ? 5 + Math.random() * 3 : 3 + Math.random() * 2),
            isLucky: isLucky,
            isMegaJackpot: isMegaJackpot,
            fragments: fragments
        };
        
        // Click handler for manual collection
        errorDiv.addEventListener('click', () => {
            this.collectError(errorData);
        });
        
        this.errorMessages.push(errorData);
        this.errorContainer.appendChild(errorDiv);
    }
    
    collectError(errorData) {
        const fragments = Math.floor(errorData.fragments * this.fragmentMultiplier);
        this.metrics.codeFragments += fragments;
        this.totalErrorsCollected++;
        
        // Track achievement progress
        if (errorData.isLucky) {
            this.luckyErrorsFound++;
        }
        if (errorData.isMegaJackpot) {
            this.megaJackpotsFound++;
        }
        
        // Remove from array and DOM
        this.errorMessages = this.errorMessages.filter(e => e.id !== errorData.id);
        if (errorData.element.parentNode) {
            errorData.element.parentNode.removeChild(errorData.element);
        }
        
        this.checkAchievements();
        this.updateUI();
    }
    
    autoCollectErrors() {
        if (!this.autoCollector) return;
        
        // Auto-collect errors automatically (fixed to work properly)
        const errorsToCollect = [...this.errorMessages];
        errorsToCollect.forEach(errorData => {
            if (Math.random() < 0.3) { // 30% chance per second to auto-collect
                this.collectError(errorData);
            }
        });
    }
    
    checkAchievements() {
        this.achievements.forEach(achievement => {
            if (!achievement.unlocked && achievement.condition()) {
                achievement.unlocked = true;
                this.showAchievementNotification(achievement);
                this.createAchievementsList(); // Update achievements display
            }
        });
    }
    
    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <i class="fas fa-trophy"></i>
                <div class="achievement-text">
                    <div class="achievement-title">Achievement Unlocked!</div>
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-desc">${achievement.description}</div>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 4000);
    }
    
    updateErrorMessages(deltaTime) {
        this.errorMessages.forEach((errorData, index) => {
            errorData.timer += deltaTime;
            
            // Remove expired errors
            if (errorData.timer >= errorData.maxTime) {
                if (errorData.element.parentNode) {
                    errorData.element.parentNode.removeChild(errorData.element);
                }
                this.errorMessages.splice(index, 1);
            }
        });
    }
    
    purchaseUpgrade(index) {
        const upgrade = this.upgrades[index];
        
        if (upgrade.purchased || this.metrics.codeFragments < upgrade.cost) {
            return;
        }
        
        this.metrics.codeFragments -= upgrade.cost;
        upgrade.purchased = true;
        upgrade.apply();
        this.upgradesPurchased++;
        
        this.createUpgradeButtons();
        this.checkAchievements();
        this.updateUI();
    }
    
    updateVisualFidelity() {
        let fidelity = 0;
        
        // Base fidelity from metrics
        fidelity += this.metrics.frameRateStability * 0.3;
        fidelity += this.metrics.textureResolution * 0.3;
        
        // Upgrade bonuses
        if (this.antiAlias) fidelity += 5;
        if (this.highPoly) fidelity += 8;
        if (this.npcAI) fidelity += 10;
        if (this.physicsEngine) fidelity += 12;
        if (this.dynamicLighting) fidelity += 15;
        if (this.advancedShaders) fidelity += 18;
        if (this.memoryOptimized) fidelity += 10;
        if (this.multiThreaded) fidelity += 12;
        if (this.rayTracing) fidelity += 20;
        if (this.neuralAI) fidelity += 25;
        if (this.quantumEngine) fidelity += 30;
        if (this.holographic) fidelity += 35;
        if (this.timeDilation) fidelity += 40;
        if (this.realityDistortion) fidelity += 50;
        
        this.visualFidelity = Math.min(100, Math.max(0, fidelity));
        this.updateCanvas();
    }
    
    updateCanvas() {
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Base grid pattern
        this.ctx.strokeStyle = `rgba(0, 255, 65, ${0.1 + this.visualFidelity * 0.003})`;
        this.ctx.lineWidth = 1;
        
        const gridSize = 20 - (this.visualFidelity * 0.1);
        for (let x = 0; x < this.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.height);
            this.ctx.stroke();
        }
        
        for (let y = 0; y < this.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }
        
        // Visual effects based on upgrades
        if (this.antiAlias) {
            this.drawAntiAliasEffect();
        }
        
        if (this.highPoly) {
            this.drawPolygonEffect();
        }
        
        if (this.dynamicLighting) {
            this.drawLightingEffect();
        }
        
        if (this.rayTracing) {
            this.drawRayTracingEffect();
        }
        
        if (this.holographic) {
            this.drawHolographicEffect();
        }
        
        if (this.realityDistortion) {
            this.drawDistortionEffect();
        }
        
        // Central core visualization
        this.drawCentralCore();
    }
    
    drawAntiAliasEffect() {
        this.ctx.strokeStyle = 'rgba(0, 255, 65, 0.3)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(this.width / 2, this.height / 2, 50, 0, Math.PI * 2);
        this.ctx.stroke();
    }
    
    drawPolygonEffect() {
        const sides = 6;
        const radius = 40;
        const centerX = this.width / 2;
        const centerY = this.height / 2;
        
        this.ctx.strokeStyle = 'rgba(0, 204, 51, 0.5)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        
        for (let i = 0; i <= sides; i++) {
            const angle = (i * 2 * Math.PI) / sides;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);
            
            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        this.ctx.stroke();
    }
    
    drawLightingEffect() {
        const gradient = this.ctx.createRadialGradient(
            this.width / 2, this.height / 2, 0,
            this.width / 2, this.height / 2, 100
        );
        gradient.addColorStop(0, 'rgba(0, 255, 65, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 255, 65, 0)');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }
    
    drawRayTracingEffect() {
        const time = Date.now() * 0.001;
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5 + time;
            const startX = this.width / 2;
            const startY = this.height / 2;
            const endX = startX + Math.cos(angle) * 200;
            const endY = startY + Math.sin(angle) * 200;
            
            this.ctx.strokeStyle = 'rgba(0, 255, 65, 0.6)';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(startX, startY);
            this.ctx.lineTo(endX, endY);
            this.ctx.stroke();
        }
    }
    
    drawHolographicEffect() {
        const time = Date.now() * 0.002;
        this.ctx.strokeStyle = `rgba(0, 255, 65, ${0.5 + 0.3 * Math.sin(time)})`;
        this.ctx.lineWidth = 3;
        
        for (let i = 0; i < 3; i++) {
            this.ctx.beginPath();
            this.ctx.arc(this.width / 2, this.height / 2, 30 + i * 20, 0, Math.PI * 2);
            this.ctx.stroke();
        }
    }
    
    drawDistortionEffect() {
        const time = Date.now() * 0.003;
        this.ctx.strokeStyle = 'rgba(255, 0, 102, 0.4)';
        this.ctx.lineWidth = 1;
        
        for (let x = 0; x < this.width; x += 40) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            for (let y = 0; y < this.height; y += 10) {
                const wave = Math.sin((y + time * 100) * 0.01) * 10;
                this.ctx.lineTo(x + wave, y);
            }
            this.ctx.stroke();
        }
    }
    
    drawCentralCore() {
        const time = Date.now() * 0.001;
        const centerX = this.width / 2;
        const centerY = this.height / 2;
        const pulse = 0.8 + 0.2 * Math.sin(time * 3);
        
        // Core circle
        this.ctx.fillStyle = `rgba(0, 255, 65, ${0.3 * pulse})`;
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 15 * pulse, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Core ring
        this.ctx.strokeStyle = `rgba(0, 255, 65, ${0.8 * pulse})`;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 20 * pulse, 0, Math.PI * 2);
        this.ctx.stroke();
    }
    
    updateMetrics(deltaTime) {
        // Update metrics based on rates
        this.metrics.frameRateStability = Math.min(
            this.metricMax.frameRateStability,
            this.metrics.frameRateStability + this.metricRates.frameRateStability * deltaTime
        );
        
        this.metrics.textureResolution = Math.min(
            this.metricMax.textureResolution,
            this.metrics.textureResolution + this.metricRates.textureResolution * deltaTime
        );
        
        // Code fragment decay
        this.decayTimer += deltaTime;
        if (this.decayTimer >= this.decayInterval) {
            this.decayTimer = 0;
            const combinedMetrics = this.metrics.frameRateStability + this.metrics.textureResolution;
            if (combinedMetrics < this.decayThreshold && this.metrics.codeFragments > 0) {
                this.metrics.codeFragments = Math.max(0, this.metrics.codeFragments - 1);
            }
        }
    }
    
    updateUI() {
        // Update metric displays
        document.getElementById('frameRateValue').textContent = this.metrics.frameRateStability.toFixed(2);
        document.getElementById('textureResValue').textContent = this.metrics.textureResolution.toFixed(2);
        document.getElementById('codeFragValue').textContent = this.metrics.codeFragments;
        document.getElementById('visualFidelityValue').textContent = Math.floor(this.visualFidelity);
        
        // Update metric bars
        const frameRatePercent = (this.metrics.frameRateStability / this.metricMax.frameRateStability) * 100;
        const textureResPercent = (this.metrics.textureResolution / this.metricMax.textureResolution) * 100;
        
        document.getElementById('frameRateFill').style.width = frameRatePercent + '%';
        document.getElementById('textureResFill').style.width = textureResPercent + '%';
        
        // Check for story and minigame unlocks
        this.checkStoryUnlocks();
        this.checkMinigameUnlocks();
        
        // Update coin display
        if (document.getElementById('coinValue')) {
            document.getElementById('coinValue').textContent = Math.floor(this.coins);
        }
        
        this.updateVisualFidelity();
    }

    checkStoryUnlocks() {
        this.storyChapters.forEach(chapter => {
            if (!chapter.unlocked && chapter.requirement && chapter.requirement()) {
                chapter.unlocked = true;
                this.showNotification(`New story chapter unlocked: ${chapter.title}`, 'story');
            }
        });
    }

    checkMinigameUnlocks() {
        this.minigames.forEach(minigame => {
            if (!minigame.unlocked && minigame.requirement && minigame.requirement()) {
                minigame.unlocked = true;
                this.showNotification(`New minigame unlocked: ${minigame.name}`, 'minigame');
            }
        });
    }
    
    restart() {
        // Reset all game state
        this.metrics = {
            frameRateStability: 1,
            textureResolution: 1,
            codeFragments: 0,
        };
        
        this.metricRates = {
            frameRateStability: 0.03,
            textureResolution: 0.01,
        };
        
        // Reset upgrades
        this.upgrades.forEach(upgrade => {
            upgrade.purchased = false;
        });
        
        // Reset upgrade states
        this.antiAlias = false;
        this.highPoly = false;
        this.npcAI = false;
        this.physicsEngine = false;
        this.dynamicLighting = false;
        this.advancedShaders = false;
        this.memoryOptimized = false;
        this.multiThreaded = false;
        this.rayTracing = false;
        this.neuralAI = false;
        this.quantumEngine = false;
        this.holographic = false;
        this.timeDilation = false;
        this.realityDistortion = false;
        this.autoCollector = false;
        this.luckyScanner = false;
        this.probabilityEngine = false;
        this.fortuneAlgorithm = false;
        
        // Clear errors
        this.errorMessages.forEach(errorData => {
            if (errorData.element.parentNode) {
                errorData.element.parentNode.removeChild(errorData.element);
            }
        });
        this.errorMessages = [];
        
        // Reset timers
        this.errorTimer = 0;
        this.errorInterval = 2;
        this.decayTimer = 0;
        this.autoCollectionTimer = 0;
        
        this.createUpgradeButtons();
        this.updateUI();
        this.updateVisualFidelity();
    }
    
    gameLoop() {
        const now = Date.now();
        const deltaTime = now - (this.lastTime || now);
        this.lastTime = now;
        
        const deltaSeconds = deltaTime / 1000;
        
        // Update game systems
        this.updateMetrics(deltaSeconds);
        this.updateErrorMessages(deltaSeconds);
        
        // Spawn errors
        this.errorTimer += deltaSeconds;
        if (this.errorTimer >= this.errorInterval) {
            this.errorTimer = 0;
            this.spawnErrorMessage();
        }
        
        // Auto-collection
        this.autoCollectionTimer += deltaSeconds;
        if (this.autoCollectionTimer >= this.autoCollectionInterval) {
            this.autoCollectionTimer = 0;
            this.autoCollectErrors();
        }
        
        // Coin generation
        this.coinTimer += deltaSeconds;
        if (this.coinTimer >= 1.0) { // Generate coins every second
            this.coinTimer = 0;
            this.coins += this.coinsPerSecond;
        }
        
        // Update UI
        this.updateUI();
        
        // Continue game loop
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Global game instance for minigame callbacks
let game;

// Start the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    game = new EngineEaterGame();
});
