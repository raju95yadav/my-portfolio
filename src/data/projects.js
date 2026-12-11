export const projects = [
  {
    id: 1,
    index: '01',
    title: 'TalkSphere',
    subtitle: 'AI Chat & Social Communication Platform',
    description:
      'Full-stack real-time communication platform engineered with Socket.io event-driven messaging, WebRTC peer-to-peer audio/video streaming (<150ms signaling latency), automated Cloudinary media compression, WaveSurfer.js audio visualization, and a context-aware Google Gemini AI assistant.',
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.io',
      'WebRTC',
      'Cloudinary',
      'Google Gemini API',
      'WaveSurfer.js',
    ],
    category: 'REAL-TIME COMMUNICATION',
    color: '#10B981',
    year: '2026',
    link: 'https://talk-sphere-pi.vercel.app/',
    github: 'https://github.com/raju95yadav/talk-sphere',
    image: '/projects/talk-sphere.png',
    // Seeded recruiter quick-access account — ensure this demo user exists in production MongoDB.
    demoCredentials: [
      {
        label: 'Guest Demo',
        email: 'demo@talksphere.dev',
        password: 'Demo@1234',
      },
    ],
    caseStudy: {
      architectureFlow: [
        {
          title: 'React Client',
          detail: 'WaveSurfer.js • WebRTC Peer',
          accent: '#38BDF8',
        },
        {
          title: 'Socket.io / WebRTC Signaling',
          detail: 'Node.js & Express Event Bus',
          accent: '#10B981',
        },
        {
          title: 'MongoDB + Cloudinary + Gemini API',
          detail: 'Chat History • Media • LLM',
          accent: '#818CF8',
        },
      ],
      challenge: {
        title: 'NAT Traversal Races & Non-Blocking AI Streaming',
        problem:
          'Early WebRTC calls dropped across symmetric NATs when ICE candidates arrived before the remote SDP description was applied, while synchronous Gemini API calls risked stalling Socket.io event loops during busy group chats.',
        solution:
          'Implemented a per-peer ICE candidate queue that buffers incoming candidates until `setRemoteDescription` resolves (with STUN/TURN fallback), and isolated Gemini inference inside async worker handlers that stream incremental chunks over dedicated socket rooms (<150ms signaling overhead).',
      },
      codeHighlight: {
        filename: 'server/socket/webrtcSignaling.js',
        summary: 'ICE-safe signaling relay + decoupled Gemini AI response emitter',
        lines: [
          "socket.on('webrtc:ice-candidate', ({ toUserId, candidate }) => {",
          '  if (!candidate) return;',
          "  io.to(userRoom(toUserId)).emit('webrtc:ice-candidate', {",
          '    fromUserId: socket.user.id,',
          '    candidate,',
          '  });',
          '});',
          '',
          "socket.on('ai:prompt', async ({ chatId, prompt }) => {",
          '  const reply = await geminiService.generateReply(chatId, prompt);',
          "  io.to(chatRoom(chatId)).emit('message:new', {",
          "    sender: 'gemini-assistant',",
          '    content: reply,',
          '  });',
          '});',
        ],
      },
    },
  },
  {
    id: 2,
    index: '02',
    title: 'Glam-Beauty',
    subtitle: 'Full-Stack Enterprise E-Commerce Platform',
    description:
      'Dual-portal cosmetics e-commerce system featuring a customer storefront and JWT RBAC-protected Super Admin panel. Built with idempotent Razorpay webhook payment verification, MongoDB aggregation pipelines for real-time Recharts sales analytics, and automated low-stock inventory alerts.',
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Tailwind CSS',
      'Vite',
      'Razorpay',
      'Cloudinary',
      'Recharts',
    ],
    category: 'E-COMMERCE PLATFORM',
    color: '#0EA5E9',
    year: '2026',
    link: 'https://beauty-glam-five.vercel.app',
    adminLink: 'https://beauty-admin-pied.vercel.app',
    github: 'https://github.com/raju95yadav/beauty-glam',
    image: '/projects/glam-beauty.png',
    // Seeded recruiter quick-access accounts — ensure both User and Admin demo accounts exist in production MongoDB.
    demoCredentials: [
      {
        label: 'User',
        email: 'user@glam.dev',
        password: 'User@1234',
      },
      {
        label: 'Admin',
        email: 'admin@glam.dev',
        password: 'Admin@1234',
      },
    ],
    caseStudy: {
      architectureFlow: [
        {
          title: 'Storefront & Admin UI',
          detail: 'React • Vite • Recharts',
          accent: '#38BDF8',
        },
        {
          title: 'Express REST API',
          detail: 'JWT Auth & RBAC Guards',
          accent: '#10B981',
        },
        {
          title: 'MongoDB + Razorpay Webhooks',
          detail: 'Aggregations • Idempotent Pay',
          accent: '#818CF8',
        },
      ],
      challenge: {
        title: 'Idempotent Razorpay Webhooks & Atomic Stock Control',
        problem:
          'Concurrent checkout callbacks or webhook retries could double-confirm orders or oversell low-stock SKUs when multiple customers purchased the last item simultaneously.',
        solution:
          'Verified HMAC-SHA256 Razorpay signatures against raw request bodies, enforced a unique `razorpayPaymentId` idempotency guard on order creation, and executed atomic MongoDB `$gte` stock decrements inside transactions so inventory never goes negative.',
      },
      codeHighlight: {
        filename: 'server/controllers/paymentWebhook.js',
        summary: 'HMAC signature check + idempotent atomic stock decrement',
        lines: [
          'const expected = crypto',
          "  .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)",
          '  .update(req.rawBody)',
          "  .digest('hex');",
          "if (expected !== signature) return res.status(401).json({ error: 'Invalid' });",
          '',
          'const order = await Order.findOneAndUpdate(',
          "  { razorpayOrderId, status: { $ne: 'PAID' } },",
          "  { $set: { status: 'PAID', razorpayPaymentId } },",
          '  { new: true }',
          ');',
          'if (!order) return res.status(200).json({ deduplicated: true });',
        ],
      },
    },
  },
  {
    id: 3,
    index: '03',
    title: 'MedLedger EHR',
    subtitle: 'NIT Jamshedpur Blockchain Research',
    description:
      'Decentralized smart-contract access control architecture for Electronic Health Records (EHR), developed during my NIT Jamshedpur CSE Summer Internship. Combines client-side AES-256-CBC encryption with off-chain IPFS Content Identifiers (CIDs) and on-chain Hyperledger Fabric multi-clearance permission policies.',
    tech: [
      'Smart Contracts',
      'Hyperledger Fabric',
      'IPFS',
      'AES-256-CBC',
      'Access Control',
      'Healthcare EHR',
    ],
    category: 'BLOCKCHAIN RESEARCH • NIT JSR',
    color: '#6366F1',
    year: '2026',
    link: '#experience',
    internalAnchor: '#experience',
    // Replace '#medledger-repo' with your public repository or research paper URL when ready.
    docsLink: '#medledger-repo',
    image: '/projects/healthcare-blockchain.jpg',
    caseStudy: {
      architectureFlow: [
        {
          title: 'Patient / Doctor Client',
          detail: 'Client-Side AES-256-CBC',
          accent: '#38BDF8',
        },
        {
          title: 'IPFS Off-Chain Storage',
          detail: 'Encrypted Blob • CID Hash',
          accent: '#10B981',
        },
        {
          title: 'Hyperledger Fabric Ledger',
          detail: 'Smart-Contract ACL Policies',
          accent: '#818CF8',
        },
      ],
      challenge: {
        title: 'Zero On-Chain PHI Exposure & Ledger Bloat Prevention',
        problem:
          'Storing raw medical scans or PDFs directly on a distributed ledger creates irreversible privacy leaks (HIPAA/GDPR risk) and degrades peer consensus throughput as payload sizes grow.',
        solution:
          'Encrypted every EHR artifact in the browser using AES-256-CBC before pinning the ciphertext to IPFS. Only the immutable IPFS CID, SHA-256 integrity hash, and patient-defined clearance policy are committed to Hyperledger Fabric chaincode.',
      },
      codeHighlight: {
        filename: 'chaincode/ehrAccessControl.js',
        summary: 'Hyperledger Fabric multi-clearance EHR grant & verification policy',
        lines: [
          'async grantAccess(ctx, recordId, doctorId, clearanceLevel) {',
          '  const record = await this.readRecord(ctx, recordId);',
          '  const callerId = ctx.clientIdentity.getID();',
          "  if (record.owner !== callerId) throw new Error('Unauthorized');",
          '',
          '  record.acl[doctorId] = {',
          '    clearanceLevel,',
          "    grantedAt: new Date().toISOString(),",
          '  };',
          '  await ctx.stub.putState(recordId, Buffer.from(JSON.stringify(record)));',
          '  return { recordId, doctorId, cid: record.ipfsCid };',
          '}',
        ],
      },
    },
  },
];
