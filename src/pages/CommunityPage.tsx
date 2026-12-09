import { motion } from 'framer-motion';
import { Github, MessageCircle } from 'lucide-react';

export function CommunityPage() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-20'>
      <div className='max-w-3xl mx-auto px-6'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className='text-center mb-12'
        >
          <h1 className='text-4xl font-bold text-white mb-4'>
            <span className='text-cyber-purple'>Community</span> Hub
          </h1>
          <p className='text-xl text-gray-300 max-w-2xl mx-auto'>
            The community space is still being set up.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className='bg-black/20 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/20 text-center'
        >
          <MessageCircle className='w-12 h-12 text-cyber-purple mx-auto mb-4' />
          <p className='text-gray-300 mb-6'>
            For now, you can ask questions in the chat mentor, or follow the code and updates on
            GitHub.
          </p>
          <a
            href='https://github.com/e-ogugua'
            target='_blank'
            rel='noopener noreferrer'
            style={{ display: 'inline-flex' }}
            className='inline-flex items-center justify-center gap-2 min-h-[44px] bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 py-3 rounded-xl font-semibold text-white border border-white/20 transition-all duration-300'
          >
            <Github className='w-5 h-5' />
            Follow on GitHub
          </a>
        </motion.div>
      </div>
    </div>
  );
}

export default CommunityPage;
