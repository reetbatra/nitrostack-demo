import { Module } from '@nitrostack/core';
import { RepoTools } from './repo.tools.js';

@Module({
  name: 'repo',
  description: 'Look up public GitHub repositories',
  controllers: [RepoTools],
})
export class RepoModule {}
