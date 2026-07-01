// App — Design canvas presenting the three Tee Time directions.

const PHONE_W = 402;
const PHONE_H = 874;

function Phone({ children, dark }) {
  return (
    <IOSDevice width={PHONE_W} height={PHONE_H} dark={dark}>
      {children}
    </IOSDevice>
  );
}

function App() {
  return (
    <DesignCanvas>
      <DCSection
        id="editorial"
        title="A · Editorial Cream"
        subtitle="Magazine masthead — huge Morion numerals as date markers, hairline borders on cream, sage as the only accent. Feels like a printed members' bulletin."
      >
        <DCArtboard id="a-discover" label="Descubre" width={PHONE_W} height={PHONE_H}>
          <Phone><A_Discover/></Phone>
        </DCArtboard>
        <DCArtboard id="a-detail" label="Detalle de salida" width={PHONE_W} height={PHONE_H}>
          <Phone><A_Detail/></Phone>
        </DCArtboard>
        <DCArtboard id="a-chats" label="Chats" width={PHONE_W} height={PHONE_H}>
          <Phone><A_ChatList/></Phone>
        </DCArtboard>
        <DCArtboard id="a-thread" label="Conversación" width={PHONE_W} height={PHONE_H}>
          <Phone><A_ChatThread/></Phone>
        </DCArtboard>
      </DCSection>

      <DCSection
        id="forest"
        title="B · Forest Club"
        subtitle="Evening clubhouse — deep forest surfaces, cream Morion type on dark, sage as the active-state accent. Premium and quieter."
      >
        <DCArtboard id="b-discover" label="Descubre" width={PHONE_W} height={PHONE_H}>
          <Phone dark><B_Discover/></Phone>
        </DCArtboard>
        <DCArtboard id="b-detail" label="Detalle de salida" width={PHONE_W} height={PHONE_H}>
          <Phone dark><B_Detail/></Phone>
        </DCArtboard>
        <DCArtboard id="b-chats" label="Chats" width={PHONE_W} height={PHONE_H}>
          <Phone dark><B_ChatList/></Phone>
        </DCArtboard>
        <DCArtboard id="b-thread" label="Conversación" width={PHONE_W} height={PHONE_H}>
          <Phone dark><B_ChatThread/></Phone>
        </DCArtboard>
      </DCSection>

      <DCSection
        id="sage"
        title="C · Sage Daylight"
        subtitle="Daytime — signature sage as the page surface, cream cards rising like field stones, a slip of warm landscape photography in each card head."
      >
        <DCArtboard id="c-discover" label="Descubre" width={PHONE_W} height={PHONE_H}>
          <Phone><C_Discover/></Phone>
        </DCArtboard>
        <DCArtboard id="c-detail" label="Detalle de salida" width={PHONE_W} height={PHONE_H}>
          <Phone><C_Detail/></Phone>
        </DCArtboard>
        <DCArtboard id="c-chats" label="Chats" width={PHONE_W} height={PHONE_H}>
          <Phone><C_ChatList/></Phone>
        </DCArtboard>
        <DCArtboard id="c-thread" label="Conversación" width={PHONE_W} height={PHONE_H}>
          <Phone><C_ChatThread/></Phone>
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
