import { websiteFeed } from '../../data/feed';

export const prerender = true;
export const GET = () => websiteFeed(true);
