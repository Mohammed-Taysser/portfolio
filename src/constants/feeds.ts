import encoding from '../assets/images/blogs/encoding-vs-encryption-vs-hashing.webp';
import publishNpm from '../assets/images/blogs/how-to-make-your-own-npm-package.webp';
import jsonb from '../assets/images/blogs/postgresql-json-vs-jsonb.webp';
import jsArrayMethods from '../assets/images/blogs/js-array-methods.webp';
import jsObjectMethods from '../assets/images/blogs/the-case-of-the-mysterious-object-object-in-javascript.webp';
import runningNodejs from '../assets/images/blogs/running-nodejs-app-as-a-background-service.webp';

const FEEDS: SingleFeed[] = [
	{
		title: 'PostgreSQL JSON vs JSONB',
		info: `If you've worked with PostgreSQL, you've probably encountered two data types that look almost identical: JSON and JSONB. So why does PostgreSQL have two different types?`,
		url: 'https://dev.to/mohammedtaysser/postgresql-json-vs-jsonb-37e7',
		img: jsonb,
		publishAt: new Date('2026-12-24T07:22:28Z'),
		provider: 'Dev.to',
	},
	{
		title: 'Encoding vs Encryption vs Hashing',
		info: `Encoding, encryption, and hashing all transform data, but their purposes are not the same. Let's break them down using practical examples.`,
		url: 'https://medium.com/@mohammed-taysser/encoding-vs-encryption-vs-hashing-9d4c93fca52d',
		img: encoding,
		publishAt: new Date('2026-12-23T07:30:07Z'),
		provider: 'Medium',
	},
	{
		title: 'Running Node.js App as a Background Service',
		info: `Learn how to run your Node.js application as a background service using PM2, systemd, and other process managers to keep it running reliably in production.`,
		url: 'https://medium.com/@mohammed-taysser/running-node-js-app-as-a-background-service-1ed491270023',
		img: runningNodejs,
		publishAt: new Date('2026-03-22T04:00:00Z'),
		provider: 'Medium',
	},
	{
		title: 'JavaScript Array Methods: A Guide with Examples',
		info: `Arrays are one of the most commonly used data structures in JavaScript. It provides a lot of built-in methods to create, modify, search, and even transform arrays result.`,
		url: 'https://dev.to/mohammedtaysser/javascript-array-methods-a-guide-with-examples-3a16',
		img: jsArrayMethods,
		publishAt: new Date('2025-09-06T12:37:00Z'),
		provider: 'Dev.to',
	},
	{
		title: 'The Case of the Mysterious [object Object] in JavaScript',
		info: `[object Object] isn't an error — it's just the default string representation of a plain JavaScript object.`,
		url: 'https://medium.com/@mohammed-taysser/the-case-of-the-mysterious-object-object-in-javascript-4e7120a28972',
		img: jsObjectMethods,
		publishAt: new Date('2025-09-06T18:58:57Z'),
		provider: 'Medium',
	},
	{
		title: 'How To Make Your Own NPM Package',
		info: `Publishing a NPM package is actually simple, for this tutorial
		I used a simple example with more complex topics, you can make
		them as complex as you see fit. Don't forget to add test for
		the package.`,
		url: 'https://dev.to/mohammedtaysser/how-to-make-your-own-npm-package-4dm2',
		img: publishNpm,
		publishAt: new Date('2023-02-21T18:10:24Z'),
		provider: 'Dev.to',
	},
];

export { FEEDS };
