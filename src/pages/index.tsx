import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Features from '@site/src/components/Features';

import styles from './index.module.css';

const example = `SenmlPack pack = SenmlJson.fromJson(requestBody);

for (SenmlRecord record : pack.resolve()) {
    store.save(record.getName(), record.getTime(), record.getValue());
}`;

const stacks = [
  {
    value: 'jackson',
    label: 'Jackson',
    install:
      'implementation("io.github.jsenml:jsenml-json-jackson:0.1.0")\nimplementation("io.github.jsenml:jsenml-cbor-jackson:0.1.0")',
    usage: `JsonMapper mapper = JsonMapper.builder()
    .addModule(new SenmlJsonJacksonModule())
    .build();

SenmlPack pack = mapper.readValue(json, SenmlPack.class);`,
    to: '/docs/plug-into-jsonmapper-and-gson',
  },
  {
    value: 'gson',
    label: 'Gson',
    install: 'implementation("io.github.jsenml:jsenml-json-gson:0.1.0")',
    usage: `Gson gson = new GsonBuilder()
    .registerTypeAdapterFactory(new SenmlTypeAdapterFactory())
    .create();

SenmlPack pack = gson.fromJson(json, SenmlPack.class);`,
    to: '/docs/plug-into-jsonmapper-and-gson',
  },
  {
    value: 'spring',
    label: 'Spring Boot',
    install: 'implementation("io.github.jsenml:jsenml-spring-boot-starter:0.1.0")',
    usage: `@PostMapping(consumes = SenmlJsonCodec.MEDIA_TYPE)
void add(@RequestBody SenmlPack pack) {
    store.add(pack.resolve());
}`,
    to: '/docs/spring/overview',
  },
  {
    value: 'model',
    label: 'Just the model',
    install: 'implementation("io.github.jsenml:jsenml-api:0.1.0")',
    usage: `SenmlPack pack = SenmlPack.of(
    SenmlRecord.builder().name("temp").unit("Cel").value(23.1).build());`,
    to: '/docs/guides/build-packs',
  },
];

function Hero(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.hero)}>
      <div className="container">
        <Heading as="h1" className={styles.title}>
          {siteConfig.title}
        </Heading>
        <p className={styles.tagline}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/docs/getting-started">
            Get started in 5 minutes
          </Link>
          <Link className="button button--outline button--primary button--lg" to="/docs/plug-into-jsonmapper-and-gson">
            Plug into JsonMapper and Gson
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <Hero />
      <main>
        <section className={styles.example}>
          <div className="container">
            <CodeBlock language="java" title="What your code looks like">
              {example}
            </CodeBlock>
          </div>
        </section>
        <section className={styles.install}>
          <div className="container">
            <Heading as="h2" className={styles.installTitle}>
              Works with what you have
            </Heading>
            <p className={styles.installLead}>
              Plug SenML into your existing mapper in one line. Your configuration stays yours.
            </p>
            <Tabs groupId="stack">
              {stacks.map((stack) => (
                <TabItem key={stack.value} value={stack.value} label={stack.label}>
                  <CodeBlock language="kotlin">{stack.install}</CodeBlock>
                  <CodeBlock language="java">{stack.usage}</CodeBlock>
                  <Link to={stack.to}>Keep reading &rarr;</Link>
                </TabItem>
              ))}
            </Tabs>
          </div>
        </section>
        <Features />
      </main>
    </Layout>
  );
}
