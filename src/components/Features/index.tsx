import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

import styles from './styles.module.css';

type Feature = {
  title: string;
  to: string;
  description: ReactNode;
};

const features: Feature[] = [
  {
    title: 'Packs you can trust',
    to: '/docs/guides/build-packs',
    description: (
      <>
        Immutable, thread-safe <code>SenmlPack</code> and <code>SenmlRecord</code> with builders. Share them freely, they
        never change under your feet.
      </>
    ),
  },
  {
    title: 'Resolve and validate',
    to: '/docs/guides/receive-packs',
    description: (
      <>
        One call expands the shorthand devices send and lists <em>every</em> problem of a bad pack, not just the first.
      </>
    ),
  },
  {
    title: 'JSON and CBOR',
    to: '/docs/guides/encode-decode',
    description: (
      <>
        <code>SenmlJson.toJson(pack)</code>, <code>SenmlCbor.fromCbor(bytes)</code>. Same output whichever library does
        the work.
      </>
    ),
  },
  {
    title: 'Keep your library',
    to: '/docs/guides/choose-backend',
    description: (
      <>
        Jackson, Jackson 2 or Gson, whatever is on your classpath. Bring your own configured mapper, it stays untouched.
      </>
    ),
  },
  {
    title: 'Spring Boot, zero config',
    to: '/docs/spring/overview',
    description: (
      <>
        Add the starter and <code>SenmlPack</code> works in controllers, <code>RestClient</code> and Swagger UI.
      </>
    ),
  },
  {
    title: 'Examples that run',
    to: '/docs/spring/examples',
    description: (
      <>
        Ready-made apps for REST, WebFlux, Kafka and RabbitMQ, with a producer that plays a device.
      </>
    ),
  },
];

export default function Features(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {features.map((feature) => (
            <div key={feature.title} className="col col--4">
              <div className={styles.card}>
                <Heading as="h3">
                  <Link to={feature.to}>{feature.title}</Link>
                </Heading>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
